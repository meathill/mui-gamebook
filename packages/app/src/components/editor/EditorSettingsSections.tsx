'use client';

import type { DisplayMode, Game, TextBoxPosition, TitleLayout } from '@roudanio/parser/src/types';
import { useTranslations } from 'next-intl';
import TypewriterSpeedField from './TypewriterSpeedField';

type GameFieldChange = (field: string, value: string | number | boolean | Record<string, unknown>) => void;

interface PlaybackModeSectionProps {
  game: Pick<Game, 'display_mode' | 'title_layout' | 'text_box_position' | 'typewriter_speed'>;
  onChange: GameFieldChange;
}

/**
 * 播放模式设置：展示方式（经典/沉浸）+ 标题页模版（传统/全屏）+ 沉浸模式专属的文字框位置与逐字速度
 */
export function PlaybackModeSection({ game, onChange }: PlaybackModeSectionProps) {
  const t = useTranslations('editor.settings.playback');
  const currentMode = game.display_mode || 'classic';
  const currentTitleLayout = game.title_layout || 'classic';

  return (
    <div className="p-4 bg-amber-50 rounded-lg border border-amber-100 space-y-3">
      <h3 className="text-sm font-medium text-amber-900">{t('heading')}</h3>
      <div>
        <label className="block text-xs text-amber-800 mb-1">{t('displayMode')}</label>
        <div className="flex gap-2">
          {(
            [
              { value: 'classic', label: t('modeClassic') },
              { value: 'immersive', label: t('modeImmersive') },
            ] as { value: DisplayMode; label: string }[]
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange('display_mode', opt.value)}
              className={`flex-1 px-3 py-2 text-sm rounded border transition ${
                currentMode === opt.value
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-amber-400'
              }`}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-xs text-amber-800 mb-1">{t('titleLayout')}</label>
        <div className="flex gap-2">
          {(
            [
              { value: 'classic', label: t('layoutClassic') },
              { value: 'fullscreen', label: t('layoutFullscreen') },
            ] as { value: TitleLayout; label: string }[]
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange('title_layout', opt.value)}
              className={`flex-1 px-3 py-2 text-sm rounded border transition ${
                currentTitleLayout === opt.value
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-amber-400'
              }`}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      {currentMode === 'immersive' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-amber-800 mb-1">{t('textBoxPosition')}</label>
            <div className="flex gap-1">
              {(
                [
                  { value: 'bottom', label: t('posBottom') },
                  { value: 'center', label: t('posCenter') },
                  { value: 'top', label: t('posTop') },
                ] as { value: TextBoxPosition; label: string }[]
              ).map((opt) => {
                const current = game.text_box_position || 'bottom';
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange('text_box_position', opt.value)}
                    className={`flex-1 px-2 py-2 text-sm rounded border transition ${
                      current === opt.value
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-amber-400'
                    }`}>
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-1 text-[11px] text-amber-700/80">{t('posHint')}</p>
          </div>
          <div>
            <label className="block text-xs text-amber-800 mb-1">{t('typewriterSpeed')}</label>
            <TypewriterSpeedField
              value={game.typewriter_speed ?? 40}
              onChange={(value) => onChange('typewriter_speed', value)}
            />
            <p className="mt-1 text-[11px] text-amber-700/80">{t('typewriterSpeedHint')}</p>
          </div>
        </div>
      )}
    </div>
  );
}
