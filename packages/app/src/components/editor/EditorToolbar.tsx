'use client';

import type { ReactNode } from 'react';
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

const SAVE_STATUS_MAP: Record<SaveStatus, { label: string; className: string }> = {
  saved: { label: '已保存', className: 'text-green-600' },
  saving: { label: '保存中...', className: 'text-gray-400' },
  unsaved: { label: '未保存', className: 'text-orange-500' },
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
  const activeTab = useEditorStore((s) => s.activeTab);
  const setActiveTab = useEditorStore((s) => s.setActiveTab);
  const chatOpen = useEditorStore((s) => s.chatOpen);
  const toggleChatOpen = useEditorStore((s) => s.toggleChatOpen);

  return (
    <header className="bg-white border-b px-3 sm:px-4 py-2 flex justify-between items-center z-10 sticky top-16">
      <div className="flex items-center gap-3">
        <Link
          href="/my/games"
          prefetch={false}
          aria-label="返回作品列表"
          className={ICON_BUTTON_PLAIN_CLASS}>
          <ArrowLeftIcon size={18} />
        </Link>
        <h1 className="font-semibold text-gray-900 text-sm hidden md:block truncate max-w-40">{title}</h1>

        {/* Tabs: 设置 | 故事 | 流程图 */}
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as Tab)}
          className="ml-2">
          <TabsList className="h-auto bg-gray-100 p-0.5">
            <TabsTrigger
              value="settings"
              aria-label="设置"
              className="h-auto flex-none gap-1.5 px-3 py-3 text-xs sm:px-2.5 sm:py-1.5">
              <GearIcon size={14} />
              <span className="hidden sm:inline">设置</span>
            </TabsTrigger>
            <TabsTrigger
              value="story"
              aria-label="故事"
              className="h-auto flex-none gap-1.5 px-3 py-3 text-xs sm:px-2.5 sm:py-1.5">
              <BookOpenIcon size={14} />
              <span className="hidden sm:inline">故事</span>
            </TabsTrigger>
            <TabsTrigger
              value="flowchart"
              aria-label="流程图"
              className="h-auto flex-none gap-1.5 px-3 py-3 text-xs sm:px-2.5 sm:py-1.5">
              <GitBranchIcon size={14} />
              <span className="hidden sm:inline">流程图</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* 中部槽位：素材协助邀请 banner（组件自带响应式隐藏） */}
      {mediaAssistanceBanner}

      <div className="flex items-center gap-1.5">
        {/* 流程图模式的工具按钮 */}
        {activeTab === 'flowchart' && (
          <>
            <button
              onClick={onAddScene}
              className={ICON_BUTTON_CLASS}
              aria-label="添加场景"
              title="添加场景">
              <PlusCircleIcon size={16} />
            </button>
            <button
              onClick={onLayout}
              className={ICON_BUTTON_CLASS}
              aria-label="自动布局"
              title="自动布局">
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
            aria-label="变量/角色面板"
            title="变量/角色面板">
            <SidebarIcon size={16} />
          </button>
        )}

        {/* 预览：走 /preview 动态路由，未发布/被封禁的作品作者也能打开 */}
        <a
          href={`${previewUrl || ''}/preview/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className={ICON_BUTTON_CLASS}
          aria-label="预览作品"
          title="预览">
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
            aria-label="AI 助手"
            title="AI 助手">
            <RobotIcon size={14} />
            <span className="hidden sm:inline">AI 助手</span>
          </button>
        )}

        {/* 自动保存状态 */}
        {!saving && (
          <span
            aria-live="polite"
            className={`text-xs hidden sm:inline ${SAVE_STATUS_MAP[saveStatus].className}`}>
            {SAVE_STATUS_MAP[saveStatus].label}
          </span>
        )}

        {/* 保存 */}
        <button
          onClick={onSave}
          disabled={saving}
          className="flex min-h-10 min-w-10 items-center gap-1.5 bg-orange-500 px-3 py-2.5 rounded text-white hover:bg-orange-600 active:bg-orange-700 disabled:opacity-50 text-xs font-medium sm:min-h-0 sm:min-w-0 sm:py-1.5"
          aria-label={saving ? '保存中' : '保存'}>
          <FloppyDiskIcon size={14} />
          <span className="hidden sm:inline">{saving ? '保存中...' : '保存'}</span>
        </button>
      </div>
    </header>
  );
}
