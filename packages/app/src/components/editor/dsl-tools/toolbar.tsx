'use client';

import { useTranslations } from 'next-intl';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  PlusIcon,
  GitBranchIcon,
  ArrowRightIcon,
  CaretDownIcon,
  ArrowCounterClockwiseIcon,
  ArrowClockwiseIcon,
} from '@phosphor-icons/react';
import type { DslToolKind } from '@/lib/editor/dsl-tools/types';

const INSERT_TOOLS: DslToolKind[] = ['dialogue', 'variable', 'conditional', 'image', 'audio', 'video', 'minigame'];
const BUTTON_CLASS =
  'flex items-center gap-1.5 rounded-md px-2.5 py-2.5 text-sm text-gray-700 hover:bg-gray-200 active:bg-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 disabled:opacity-30 sm:py-2';

export default function DslToolbar({
  onOpen,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: {
  onOpen: (kind: DslToolKind) => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}) {
  const t = useTranslations('editor.dslTools');
  return (
    <div
      role="toolbar"
      aria-label={t('toolbar.ariaLabel')}
      className="flex shrink-0 flex-wrap items-center gap-0.5 border-b border-gray-200 bg-gray-50 px-2 py-1.5">
      <button
        type="button"
        className={BUTTON_CLASS}
        onClick={() => onOpen('scene')}>
        <PlusIcon size={16} />
        {t('toolbar.newScene')}
      </button>
      <button
        type="button"
        className={BUTTON_CLASS}
        onClick={() => onOpen('choice')}>
        <GitBranchIcon size={16} />
        {t('toolbar.addChoice')}
      </button>
      <button
        type="button"
        className={BUTTON_CLASS}
        onClick={() => onOpen('redirect')}>
        <ArrowRightIcon size={16} />
        {t('toolbar.redirect')}
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger className={BUTTON_CLASS}>
          {t('toolbar.insert')}
          <CaretDownIcon size={14} />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          sideOffset={6}
          className="min-w-40">
          {INSERT_TOOLS.map((kind) => (
            <DropdownMenuItem
              key={kind}
              onSelect={() => onOpen(kind)}>
              {t(`labels.${kind}`)}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="mx-1 h-5 w-px bg-gray-300" />
      <button
        type="button"
        className={BUTTON_CLASS}
        onClick={onUndo}
        disabled={!canUndo}
        title={t('toolbar.undoTitle')}
        aria-label={t('toolbar.undo')}>
        <ArrowCounterClockwiseIcon size={16} />
      </button>
      <button
        type="button"
        className={BUTTON_CLASS}
        onClick={onRedo}
        disabled={!canRedo}
        title={t('toolbar.redoTitle')}
        aria-label={t('toolbar.redo')}>
        <ArrowClockwiseIcon size={16} />
      </button>
    </div>
  );
}
