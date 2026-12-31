'use client';

import { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { isSupportedLocale, withLocalePrefix } from '@/i18n/config';
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Edge,
  MiniMap,
  useOnSelectionChange,
  Node,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './editor.css';
import { WEBMCP_TOOLS } from '@mui-gamebook/webmcp';
import { hasSubstantialScript } from '@/lib/editor/generate-script';
import { useEditorData } from '@/lib/editor/useEditorData';
import { useEditorViewSync } from '@/lib/editor/use-editor-view-sync';
import { useFlowNodeHandlers } from '@/lib/editor/useFlowNodeHandlers';
import { useWebMcpTools } from '@/lib/editor/useWebMcpTools';
import { useEditorStore } from '@/lib/editor/store';
import { useIsMobile } from '@/hooks/useIsMobile';
import SceneNode from '@/components/editor/SceneNode';
import Inspector from '@/components/editor/Inspector';
import EditorToolbar from '@/components/editor/EditorToolbar';
import MediaAssistanceBanner from '@/components/editor/media-assistance-banner';
import EditorLeftSidebar from '@/components/editor/EditorLeftSidebar';
import RichEditor, { type RichEditorHandle } from '@/components/editor/RichEditor';
import EditorSkeleton from '@/components/editor/editor-skeleton';
import { useDialog } from '@/components/Dialog';
import { useUnsavedChangesWarning, useUndoRedoShortcuts } from '@/hooks/useUndoRedo';
import { useAutoSave, type SaveStatus } from '@/hooks/useAutoSave';

// 非首屏重组件按需加载：设置 tab 的 @uiw/react-md-editor 是首屏包体积大头之一
const EditorSettingsTab = dynamic(() => import('@/components/editor/EditorSettingsTab'), {
  ssr: false,
  loading: () => <div className="p-6 text-center text-sm text-gray-500">…</div>,
});
const StoryImporter = dynamic(() => import('@/components/editor/StoryImporter'), { ssr: false });
const ChatPanel = dynamic(() => import('@/components/editor/ChatPanel'), { ssr: false });

const nodeTypes = { scene: SceneNode };

export default function VisualEditor({ id, previewUrl }: { id: string; previewUrl?: string }) {
  const t = useTranslations('editor');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending: isAuthPending } = authClient.useSession();
  const { screenToFlowPosition, fitView } = useReactFlow();
  const dialog = useDialog();
  const isMobile = useIsMobile();

  useUnsavedChangesWarning();
  useUndoRedoShortcuts();

  useEffect(() => {
    if (!isAuthPending && !session) {
      // 带上当前编辑器路径（含 query），登录后回到正在编辑的作品而不是首页
      router.push(
        `${withLocalePrefix('/sign-in', locale)}?redirect=${encodeURIComponent(window.location.pathname + window.location.search)}`,
      );
    }
  }, [isAuthPending, session, router, locale]);

  // Store UI 状态
  const activeTab = useEditorStore((s) => s.activeTab);
  const setViewMode = useEditorStore((s) => s.setViewMode);
  const chatOpen = useEditorStore((s) => s.chatOpen);
  const setChatOpen = useEditorStore((s) => s.setChatOpen);
  const leftSidebarOpen = useEditorStore((s) => s.leftSidebarOpen);
  const toggleLeftSidebar = useEditorStore((s) => s.toggleLeftSidebar);
  const setLeftSidebarOpen = useEditorStore((s) => s.setLeftSidebarOpen);
  const showImporter = useEditorStore((s) => s.showImporter);
  const setShowImporter = useEditorStore((s) => s.setShowImporter);
  const selectedNode = useEditorStore((s) => s.selectedNode);
  const setSelectedNode = useEditorStore((s) => s.setSelectedNode);
  const selectedEdge = useEditorStore((s) => s.selectedEdge);
  const setSelectedEdge = useEditorStore((s) => s.setSelectedEdge);

  // React Flow 状态
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const [sceneIds, setSceneIds] = useState<string[]>([]);
  const [editorHandle, setEditorHandle] = useState<RichEditorHandle | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');

  const {
    originalGame,
    setOriginalGame,
    slug,
    setSlug,
    textContent,
    setTextContent,
    loading,
    saving,
    error,
    handleSave: saveGame,
    cloudSave,
    handleScriptImport,
    initialFlow,
    scanAndRegisterPendingOperations,
  } = useEditorData({ id, setNodes }) as ReturnType<typeof useEditorData> & {
    scanAndRegisterPendingOperations: (nodes: Node[]) => void;
  };

  // 自动保存
  useAutoSave({
    gameId: id,
    content: textContent,
    slug,
    ready: !loading && !!originalGame,
    onCloudSave: cloudSave,
    onStatusChange: setSaveStatus,
  });

  const { currentDsl, handleStoryChange, handleSidebarChange } = useEditorViewSync({
    activeTab,
    setViewMode,
    nodes,
    edges,
    setNodes,
    setEdges,
    originalGame,
    setOriginalGame,
    textContent,
    setTextContent,
    initialFlow,
    scanAndRegisterPendingOperations,
  });

  useEffect(() => {
    if (!loading && searchParams.get('showImporter') === 'true') {
      setShowImporter(true);
      router.replace(`/my/edit/${id}`);
    }
  }, [loading, searchParams, router, id, setShowImporter]);

  useOnSelectionChange({
    onChange: ({ nodes, edges }) => {
      setSelectedNode(nodes[0] || null);
      setSelectedEdge(edges[0] || null);
    },
  });

  async function handleSave() {
    // 流程图模式下，viewMode 是 visual；故事模式下是 text
    const viewMode = activeTab === 'flowchart' ? 'visual' : 'text';
    const saved = await saveGame(nodes, edges, viewMode, activeTab);
    setSaveStatus(saved ? 'saved' : 'unsaved');
  }

  async function handleImport(script: string) {
    await handleScriptImport(
      script,
      (newNodes) => setNodes(newNodes),
      (newEdges) => setEdges(newEdges),
      'text',
      setViewMode,
    );
  }

  const {
    onConnect,
    handleNodeChange,
    handleNodeIdChange,
    handleEdgeChange,
    handleAddScene,
    handleLayout,
    handleFunctionCall,
  } = useFlowNodeHandlers({
    nodes,
    edges,
    setNodes,
    setEdges,
    selectedNode,
    setSelectedNode,
    selectedEdge,
    setSelectedEdge,
    originalGame,
    setOriginalGame,
    activeTab,
    textContent,
    setTextContent,
    screenToFlowPosition,
    fitView,
    dialog,
  });

  // 编辑器页 in-page WebMCP：浏览器 AI 可直接调用读写工具（写操作走同一工作副本执行链路）
  useWebMcpTools({
    tools: WEBMCP_TOOLS,
    execute: (name, args) => {
      const result = handleFunctionCall([{ name, args }]);
      return JSON.stringify({
        ok: result.ok,
        changed: result.changed,
        results: result.results,
        ...(result.error ? { error: result.error } : {}),
      });
    },
  });

  // 鉴权未知、数据加载、过期 session 跳转中：先给骨架，避免移动端看到空白/不可交互的文本
  if (isAuthPending || loading) return <EditorSkeleton label={t('skeleton.loading')} />;
  if (!session) {
    return <EditorSkeleton label={t('skeleton.sessionExpired')} />;
  }
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  // ChatPanel 渲染（所有非 settings tab 共用）
  const chatPanel = chatOpen && originalGame && (
    <div>
      <ChatPanel
        gameId={id}
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        dsl={currentDsl}
        story={originalGame.backgroundStory}
        characters={originalGame.ai?.characters}
        variables={originalGame.initialState as Record<string, unknown>}
        onFunctionCall={handleFunctionCall}
      />
    </div>
  );

  return (
    <div
      className="grow bg-gray-50 game-editor"
      data-editor-tab={activeTab}>
      {/* 移动端抽屉遮罩：点击关闭侧栏与 AI 面板 */}
      {isMobile && (leftSidebarOpen || chatOpen) && (
        <div
          role="presentation"
          aria-hidden="true"
          data-testid="editor-panel-backdrop"
          onClick={() => {
            setLeftSidebarOpen(false);
            setChatOpen(false);
          }}
          className="md:hidden fixed inset-0 z-30 bg-black/30"
        />
      )}

      <EditorToolbar
        title={originalGame?.title || originalGame?.slug}
        slug={slug}
        saving={saving}
        saveStatus={saveStatus}
        previewUrl={previewUrl}
        onAddScene={handleAddScene}
        onLayout={handleLayout}
        onSave={handleSave}
        leftSidebarOpen={leftSidebarOpen}
        onToggleLeftSidebar={toggleLeftSidebar}
        mediaAssistanceBanner={originalGame ? <MediaAssistanceBanner game={originalGame} /> : undefined}
      />

      {/* 设置 tab */}
      {activeTab === 'settings' && originalGame && (
        <div className="grow overflow-y-auto bg-gray-50 p-6">
          <EditorSettingsTab
            content={textContent}
            game={originalGame}
            id={id}
            onChange={setOriginalGame}
            onSlugChange={setSlug}
            slug={slug}
          />
        </div>
      )}

      {/* 故事 tab: 左侧栏 + TipTap 编辑器 + AI 助手 */}
      {activeTab === 'story' && (
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <div className="min-h-0 shrink-0">
            {leftSidebarOpen && originalGame && (
              <EditorLeftSidebar
                game={originalGame}
                gameId={id}
                onGameChange={handleSidebarChange}
                sceneIds={sceneIds}
                onScrollToScene={(sceneId) => editorHandle?.scrollToScene(sceneId)}
                onClose={() => setLeftSidebarOpen(false)}
              />
            )}
          </div>
          <div className="min-h-0 min-w-0 flex-1 flex flex-col overflow-hidden">
            <div className="min-h-0 flex-1 p-4 overflow-hidden">
              <RichEditor
                content={textContent}
                onChange={handleStoryChange}
                placeholder={t('storyPlaceholder')}
                gameId={id}
                variableNames={originalGame ? Object.keys(originalGame.initialState) : []}
                characters={originalGame?.ai.characters}
                onScenesChange={setSceneIds}
                onEditorReady={setEditorHandle}
              />
            </div>
          </div>
          {chatPanel}
        </div>
      )}

      {/* 流程图 tab: 左侧栏 + React Flow + Inspector + AI 助手 */}
      {activeTab === 'flowchart' && (
        <div className="flex grow overflow-hidden">
          {leftSidebarOpen && originalGame && (
            <EditorLeftSidebar
              game={originalGame}
              gameId={id}
              onGameChange={(updater) => setOriginalGame((prev) => (prev ? updater(prev) : prev))}
              onClose={() => setLeftSidebarOpen(false)}
            />
          )}
          <div className="flex-1 relative">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              fitView>
              <Background />
              <Controls />
              <MiniMap />
            </ReactFlow>
          </div>
          <Inspector
            aiConfig={originalGame?.ai}
            initialState={originalGame?.initialState}
            onNodeChange={handleNodeChange}
            onNodeIdChange={handleNodeIdChange}
            onEdgeChange={handleEdgeChange}
          />
          {chatPanel}
        </div>
      )}

      {showImporter && (
        <StoryImporter
          id={id}
          initialStory={originalGame?.storyPrompt}
          existingScript={hasSubstantialScript(originalGame) ? textContent : undefined}
          onImport={handleImport}
          onClose={() => setShowImporter(false)}
          onSaveStory={async (story) => {
            try {
              await fetch(`/api/cms/games/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content: textContent, slug, storyPrompt: story }),
              });
              setOriginalGame((prev) => (prev ? { ...prev, storyPrompt: story } : prev));
            } catch (e) {
              console.error('Failed to save story prompt:', e);
            }
          }}
        />
      )}
    </div>
  );
}
