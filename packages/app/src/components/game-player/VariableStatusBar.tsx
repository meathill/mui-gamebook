'use client';

import { CaretDownIcon, GaugeIcon } from '@phosphor-icons/react';
import type { RuntimeState, VariableMeta } from '@roudanio/parser/src/types';
import { useTranslations } from 'next-intl';
import { useId, useState } from 'react';
import VariableIndicator from './VariableIndicator';

interface VariableStatusBarProps {
  variables: { key: string; meta: VariableMeta }[];
  runtimeState: RuntimeState;
}

/**
 * 经典模式可见变量状态栏：
 * - 桌面端（sm+）保持横向平铺
 * - 移动端（<sm）收进单行折叠「状态」入口，点开查看完整不截断变量，减少裸露图标误触（issue #40）
 */
export default function VariableStatusBar({ variables, runtimeState }: VariableStatusBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const panelId = useId();
  const t = useTranslations('game');

  if (variables.length === 0) return null;

  function handleToggle() {
    setIsExpanded((prev) => !prev);
  }

  return (
    <div className="bg-gray-50 border-b">
      {/* 桌面端：保持横向展开 */}
      <div className="hidden sm:block px-4 py-2">
        <div className="max-w-2xl mx-auto flex flex-wrap gap-2">
          {variables.map(({ key, meta }) => (
            <VariableIndicator
              key={key}
              varKey={key}
              meta={meta}
              currentValue={runtimeState[key]}
            />
          ))}
        </div>
      </div>

      {/* 移动端：收进单行折叠入口，避免 3 列窄屏截断与图标误触死点击 */}
      <div className="sm:hidden">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={handleToggle}
          className="w-full flex items-center justify-between gap-2 px-4 py-2 text-xs font-medium text-gray-700 active:bg-gray-100 transition-colors">
          <span className="inline-flex items-center gap-1.5">
            <GaugeIcon
              size={14}
              className="text-gray-500 shrink-0"
              aria-hidden="true"
            />
            <span>{t('variablesStatus', { count: variables.length })}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-gray-500">
            <span>{isExpanded ? t('collapse') : t('expand')}</span>
            <CaretDownIcon
              size={14}
              className={`transition-transform duration-200 motion-reduce:transition-none ${isExpanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </span>
        </button>

        {isExpanded && (
          <div
            id={panelId}
            className="px-4 pb-3 pt-2 border-t border-gray-200/70 space-y-2.5">
            {variables.map(({ key, meta }) => (
              <VariableIndicator
                key={key}
                varKey={key}
                meta={meta}
                currentValue={runtimeState[key]}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
