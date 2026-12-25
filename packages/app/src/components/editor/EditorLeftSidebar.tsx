'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { BracketsCurlyIcon, UsersIcon, ListIcon, XIcon } from '@phosphor-icons/react';
import { SidebarOutline, SidebarVariables, SidebarCharacters } from './sidebar';
import { cn } from '@/lib';
import { useIsMobile } from '@/hooks/useIsMobile';
import type { Game } from '@roudanio/parser/src/types';

type SidebarTab = 'outline' | 'variables' | 'characters';

interface EditorLeftSidebarProps {
  game: Game;
  gameId: string;
  onGameChange: (updater: (prev: Game) => Game) => void;
  /** 场景 ID 列表（从编辑器文本中提取） */
  sceneIds?: string[];
  /** 点击大纲中的场景时回调 */
  onScrollToScene?: (sceneId: string) => void;
  /** 移动端抽屉关闭（桌面端常驻，不传） */
  onClose?: () => void;
}

export default function EditorLeftSidebar({
  game,
  gameId,
  onGameChange,
  sceneIds,
  onScrollToScene,
  onClose,
}: EditorLeftSidebarProps) {
  const t = useTranslations('editor.sidebar');
  const [tab, setTab] = useState<SidebarTab>('outline');
  const isMobile = useIsMobile();

  return (
    <div
      className={cn(
        'editor-sidebar border-r border-gray-200 bg-white flex flex-col shrink-0 overflow-hidden',
        // 小屏改为覆盖在编辑区上的抽屉：桌面端 288px 固定宽会把编辑区挤到 0 宽
        isMobile
          ? 'fixed bottom-0 left-0 top-16 z-40 w-[85vw] max-w-80 shadow-xl'
          : 'w-72 h-[calc(100dvh-7rem-2px)] max-h-[calc(100dvh-7rem-2px)] sticky top-28',
      )}>
      {/* Tab 切换 */}
      <div className="flex items-center border-b border-gray-200 shrink-0">
        <div className="flex flex-1">
          <button
            onClick={() => setTab('outline')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${
              tab === 'outline' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}>
            <ListIcon size={14} />
            {t('outline')}
          </button>
          <button
            onClick={() => setTab('variables')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${
              tab === 'variables' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}>
            <BracketsCurlyIcon size={14} />
            {t('variables')}
          </button>
          <button
            onClick={() => setTab('characters')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${
              tab === 'characters' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}>
            <UsersIcon size={14} />
            {t('characters')}
          </button>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t('close')}
            className="md:hidden inline-flex min-h-10 min-w-10 items-center justify-center text-gray-500 active:bg-gray-100">
            <XIcon size={18} />
          </button>
        )}
      </div>

      {/* 内容区 */}
      <div className="flex-1 overflow-y-auto">
        {tab === 'outline' && (
          <SidebarOutline
            sceneIds={sceneIds || []}
            onScrollToScene={onScrollToScene}
          />
        )}
        {tab === 'variables' && (
          <SidebarVariables
            state={game.initialState}
            scenes={sceneIds ? Object.fromEntries(sceneIds.map((sceneId) => [sceneId, { id: sceneId }])) : game.scenes}
            onChange={(newState) => onGameChange((prev) => ({ ...prev, initialState: newState }))}
          />
        )}
        {tab === 'characters' && (
          <SidebarCharacters
            characters={game.ai.characters || {}}
            onChange={(chars) => onGameChange((prev) => ({ ...prev, ai: { ...prev.ai, characters: chars } }))}
            gameId={gameId}
          />
        )}
      </div>
    </div>
  );
}
