'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import {
  FloppyDiskIcon,
  ArrowLeftIcon,
  ArrowSquareOutIcon,
  PlusCircleIcon,
  LayoutIcon,
  GearIcon,
  BookOpenIcon,
  RobotIcon,
  GitBranchIcon,
  SidebarIcon,
} from '@phosphor-icons/react';
import EditorGuide from './editor-guide';
import { useEditorStore } from '@/lib/editor/store';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { SaveStatus } from '@/hooks/useAutoSave';

export type Tab = 'settings' | 'story' | 'flowchart';

interface EditorToolbarProps {
  title?: string;
  slug: string;
  saving: boolean;
  saveStatus?: SaveStatus;
  previewUrl?: string;
  onAddScene: () => void;
  onLayout: () => void;
  onSave: () => void;
  leftSidebarOpen: boolean;
  onToggleLeftSidebar: () => void;
  /** 中部槽位：长期展示的素材协助邀请 banner 等 */
  mediaAssistanceBanner?: ReactNode;
}

const SAVE_STATUS_STYLE: Record<SaveStatus, string> = {
  saved: 'text-green-600',
  saving: 'text-gray-400',
  unsaved: 'text-orange-500',
};

// 移动端图标按钮统一 ≥40px 触控目标，桌面端保持紧凑
const ICON_BUTTON_CLASS =
  'inline-flex min-h-10 min-w-10 items-center justify-center p-1.5 text-gray-600 hover:bg-gray-100 active:bg-gray-200 rounded border border-gray-200 sm:min-h-0 sm:min-w-0';
const ICON_BUTTON_PLAIN_CLASS =
  'inline-flex min-h-10 min-w-10 items-center justify-center text-gray-500 hover:text-gray-700 active:bg-gray-100 rounded sm:min-h-0 sm:min-w-0';

export default function EditorToolbar({
  title,
  slug,
  saving,
  saveStatus = 'saved',
  previewUrl,
  onAddScene,
  onLayout,
  onSave,
  leftSidebarOpen,
  onToggleLeftSidebar,
  mediaAssistanceBanner,
}: EditorToolbarProps) {
  const t = useTranslations('editor.toolbar');
  const activeTab = useEditorStore((s) => s.activeTab);
  const setActiveTab = useEditorStore((s) => s.setActiveTab);
  const chatOpen = useEditorStore((s) => s.chatOpen);
  const toggleChatOpen = useEditorStore((s) => s.toggleChatOpen);

  return (
    <header className="bg-white border-b px-2 sm:px-4 py-2 flex flex-wrap gap-y-1 justify-between items-center z-10 sticky top-16">
      <div className="flex items-center sm:gap-3">
        <Link
          href="/my/games"
          prefetch={false}
          aria-label={t('backToGames')}
          className={ICON_BUTTON_PLAIN_CLASS}>
          <ArrowLeftIcon size={18} />
        </Link>
        <h1 className="font-semibold text-gray-900 text-sm hidden md:block truncate max-w-40">{title}</h1>

        {/* Tabs: 设置 | 故事 | 流程图 */}
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as Tab)}
          className="sm:ml-2">
          <TabsList className="h-auto bg-gray-100 p-0.5">
            <TabsTrigger
              value="settings"
              aria-label={t('settings')}
              className="h-auto min-w-10 flex-none gap-1.5 px-2.5 py-3 text-xs sm:py-1.5">
              <GearIcon size={14} />
              <span className="hidden sm:inline">{t('settings')}</span>
            </TabsTrigger>
            <TabsTrigger
              value="story"
              aria-label={t('story')}
              className="h-auto min-w-10 flex-none gap-1.5 px-2.5 py-3 text-xs sm:py-1.5">
              <BookOpenIcon size={14} />
              <span className="hidden sm:inline">{t('story')}</span>
            </TabsTrigger>
            <TabsTrigger
              value="flowchart"
              aria-label={t('flowchart')}
              className="h-auto min-w-10 flex-none gap-1.5 px-2.5 py-3 text-xs sm:py-1.5">
              <GitBranchIcon size={14} />
              <span className="hidden sm:inline">{t('flowchart')}</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* 中部槽位：素材协助邀请 banner（组件自带响应式隐藏） */}
      {mediaAssistanceBanner}

      <div className="ml-auto flex items-center gap-0.5 sm:gap-1.5">
        <EditorGuide />
        {/* 流程图模式的工具按钮 */}
        {activeTab === 'flowchart' && (
          <>
            <button
              onClick={onAddScene}
              className={ICON_BUTTON_CLASS}
              aria-label={t('addScene')}
              title={t('addScene')}>
              <PlusCircleIcon size={16} />
            </button>
            <button
              onClick={onLayout}
              className={ICON_BUTTON_CLASS}
              aria-label={t('autoLayout')}
              title={t('autoLayout')}>
              <LayoutIcon size={16} />
            </button>
            <div className="w-px h-5 bg-gray-200 mx-1" />
          </>
        )}

        {/* 左侧栏切换 */}
        {activeTab !== 'settings' && (
          <button
            onClick={onToggleLeftSidebar}
            className={`inline-flex min-h-10 min-w-10 items-center justify-center p-1.5 rounded border transition-colors active:bg-gray-200 sm:min-h-0 sm:min-w-0 ${
              leftSidebarOpen
                ? 'text-gray-900 bg-gray-100 border-gray-300'
                : 'text-gray-500 hover:bg-gray-100 border-gray-200'
            }`}
            aria-label={t('sidebarPanel')}
            title={t('sidebarPanel')}>
            <SidebarIcon size={16} />
          </button>
        )}

        {/* 预览：走 /preview 动态路由，未发布/被封禁的作品作者也能打开 */}
        <a
          href={`${previewUrl || ''}/preview/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className={ICON_BUTTON_CLASS}
          aria-label={t('previewAria')}
          title={t('preview')}>
          <ArrowSquareOutIcon size={16} />
        </a>

        {/* AI 助手 */}
        {activeTab !== 'settings' && (
          <button
            onClick={toggleChatOpen}
            className={`flex min-h-10 min-w-10 items-center gap-1.5 px-2.5 py-2.5 rounded text-xs border transition-colors active:bg-gray-200 sm:min-h-0 sm:min-w-0 sm:py-1.5 ${
              chatOpen
                ? 'bg-orange-500 text-white border-orange-500'
                : 'text-gray-600 hover:bg-gray-100 border-gray-200'
            }`}
            aria-label={t('aiAssistant')}
            title={t('aiAssistant')}>
            <RobotIcon size={14} />
            <span className="hidden sm:inline">{t('aiAssistant')}</span>
          </button>
        )}

        {/* 自动保存状态 */}
        {!saving && (
          <span
            aria-live="polite"
            className={`text-xs hidden sm:inline ${SAVE_STATUS_STYLE[saveStatus]}`}>
            {t(saveStatus)}
          </span>
        )}

        {/* 保存 */}
        <button
          onClick={onSave}
          disabled={saving}
          className="flex min-h-10 min-w-10 items-center gap-1.5 bg-orange-500 px-3 py-2.5 rounded text-white hover:bg-orange-600 active:bg-orange-700 disabled:opacity-50 text-xs font-medium sm:min-h-0 sm:min-w-0 sm:py-1.5"
          aria-label={saving ? t('savingShort') : t('save')}>
          <FloppyDiskIcon size={14} />
          <span className="hidden sm:inline">{saving ? t('saving') : t('save')}</span>
        </button>
      </div>
    </header>
  );
}
