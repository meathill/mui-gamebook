/**
 * 编辑器状态管理
 * 使用 Zustand 管理编辑器的全局状态
 * 使用 zundo 提供 undo/redo 功能
 */
import { create } from 'zustand';
import { temporal } from 'zundo';
import type { TemporalState } from 'zundo';
import type { Node, Edge } from '@xyflow/react';
import type { Game, GameState, AICharacter } from '@roudanio/parser/src/types';
import { isMobileViewport } from '@/hooks/useIsMobile';
import type { SceneNodeData } from './transformers';
import type { Tab } from '@/components/editor/EditorToolbar';

interface EditorState {
  // 游戏数据
  game: Game | null;
  slug: string;
  textContent: string;

  // React Flow
  nodes: Node<SceneNodeData>[];
  edges: Edge[];

  // UI 状态
  activeTab: Tab;
  viewMode: 'visual' | 'text'; // 保留用于内部兼容
  chatOpen: boolean;
  leftSidebarOpen: boolean;
  showImporter: boolean;
  isGuideOpen: boolean;

  // 选中元素
  selectedNode: Node | null;
  selectedEdge: Edge | null;

  // 加载保存状态
  loading: boolean;
  saving: boolean;
  error: string | null;
}

interface EditorActions {
  // 游戏数据操作
  setGame: (game: Game | null) => void;
  updateGame: (updater: (game: Game) => Game) => void;
  setSlug: (slug: string) => void;
  setTextContent: (content: string) => void;

  // React Flow 操作
  setNodes: (nodes: Node<SceneNodeData>[] | ((prev: Node<SceneNodeData>[]) => Node<SceneNodeData>[])) => void;
  setEdges: (edges: Edge[] | ((prev: Edge[]) => Edge[])) => void;

  // UI 状态操作
  setActiveTab: (tab: Tab) => void;
  setViewMode: (mode: 'visual' | 'text') => void;
  setChatOpen: (open: boolean) => void;
  toggleChatOpen: () => void;
  setLeftSidebarOpen: (open: boolean) => void;
  toggleLeftSidebar: () => void;
  setShowImporter: (show: boolean) => void;
  setGuideOpen: (open: boolean) => void;

  // 选中元素操作
  setSelectedNode: (node: Node | null) => void;
  setSelectedEdge: (edge: Edge | null) => void;

  // 加载保存状态操作
  setLoading: (loading: boolean) => void;
  setSaving: (saving: boolean) => void;
  setError: (error: string | null) => void;

  // 便捷方法
  updateGameState: (newState: GameState) => void;
  updateCharacters: (characters: Record<string, AICharacter>) => void;

  // 重置
  reset: () => void;
}

// UI 面板状态持久化
const UI_STORAGE_KEY = 'editor-ui-prefs';

export interface UiPrefs {
  chatOpen: boolean;
  leftSidebarOpen: boolean;
}

export const DEFAULT_UI_PREFS: UiPrefs = { chatOpen: true, leftSidebarOpen: true };

/**
 * 小屏（<768px）强制关闭两个侧面板：288px 左侧栏 + 320px AI 面板会把编辑区挤到 0 宽。
 * 只影响初始状态，不写回 localStorage，避免覆盖桌面偏好。
 */
export function resolveUiPrefs(raw: string | null, isMobile: boolean): UiPrefs {
  if (isMobile) return { chatOpen: false, leftSidebarOpen: false };
  if (!raw) return DEFAULT_UI_PREFS;
  try {
    const parsed = JSON.parse(raw) as Partial<UiPrefs>;
    return {
      chatOpen: parsed.chatOpen ?? DEFAULT_UI_PREFS.chatOpen,
      leftSidebarOpen: parsed.leftSidebarOpen ?? DEFAULT_UI_PREFS.leftSidebarOpen,
    };
  } catch {
    return DEFAULT_UI_PREFS;
  }
}

function loadUiPrefs(): UiPrefs {
  if (typeof window === 'undefined') return DEFAULT_UI_PREFS;
  return resolveUiPrefs(localStorage.getItem(UI_STORAGE_KEY), isMobileViewport());
}

function saveUiPrefs(prefs: Partial<UiPrefs>) {
  if (typeof window === 'undefined') return;
  try {
    const current = loadUiPrefs();
    localStorage.setItem(UI_STORAGE_KEY, JSON.stringify({ ...current, ...prefs }));
  } catch {
    // ignore
  }
}

const uiPrefs = loadUiPrefs();

const initialState: EditorState = {
  game: null,
  slug: '',
  textContent: '',
  nodes: [],
  edges: [],
  activeTab: 'story',
  viewMode: 'text',
  chatOpen: uiPrefs.chatOpen,
  leftSidebarOpen: uiPrefs.leftSidebarOpen,
  showImporter: false,
  isGuideOpen: false,
  selectedNode: null,
  selectedEdge: null,
  loading: true,
  saving: false,
  error: null,
};

// 需要被 undo/redo 追踪的状态类型
type TrackedState = Pick<EditorState, 'game' | 'nodes' | 'edges' | 'textContent'>;

export const useEditorStore = create<EditorState & EditorActions>()(
  temporal(
    (set, get) => ({
      ...initialState,

      // 游戏数据操作
      setGame: (game) => set({ game }),
      updateGame: (updater) => {
        const { game } = get();
        if (game) {
          set({ game: updater(game) });
        }
      },
      setSlug: (slug) => set({ slug }),
      setTextContent: (textContent) => set({ textContent }),

      // React Flow 操作
      setNodes: (nodesOrUpdater) => {
        if (typeof nodesOrUpdater === 'function') {
          set((state) => ({ nodes: nodesOrUpdater(state.nodes) }));
        } else {
          set({ nodes: nodesOrUpdater });
        }
      },
      setEdges: (edgesOrUpdater) => {
        if (typeof edgesOrUpdater === 'function') {
          set((state) => ({ edges: edgesOrUpdater(state.edges) }));
        } else {
          set({ edges: edgesOrUpdater });
        }
      },

      // UI 状态操作
      setActiveTab: (activeTab) => set({ activeTab }),
      setViewMode: (viewMode) => set({ viewMode }),
      setChatOpen: (chatOpen) => {
        set({ chatOpen });
        saveUiPrefs({ chatOpen });
      },
      toggleChatOpen: () =>
        set((state) => {
          const chatOpen = !state.chatOpen;
          saveUiPrefs({ chatOpen });
          return { chatOpen };
        }),
      setLeftSidebarOpen: (leftSidebarOpen) => {
        set({ leftSidebarOpen });
        saveUiPrefs({ leftSidebarOpen });
      },
      toggleLeftSidebar: () =>
        set((state) => {
          const leftSidebarOpen = !state.leftSidebarOpen;
          saveUiPrefs({ leftSidebarOpen });
          return { leftSidebarOpen };
        }),
      setShowImporter: (showImporter) => set({ showImporter }),
      setGuideOpen: (isGuideOpen) => set({ isGuideOpen }),

      // 选中元素操作
      setSelectedNode: (selectedNode) => set({ selectedNode }),
      setSelectedEdge: (selectedEdge) => set({ selectedEdge }),

      // 加载保存状态操作
      setLoading: (loading) => set({ loading }),
      setSaving: (saving) => set({ saving }),
      setError: (error) => set({ error }),

      // 便捷方法
      updateGameState: (newState) => {
        const { game } = get();
        if (game) {
          set({ game: { ...game, initialState: newState } });
        }
      },
      updateCharacters: (characters) => {
        const { game } = get();
        if (game) {
          set({ game: { ...game, ai: { ...game.ai, characters } } });
        }
      },

      // 重置
      reset: () => set(initialState),
    }),
    {
      // 只追踪需要 undo/redo 的状态（游戏数据），忽略 UI 状态
      partialize: (state): TrackedState => ({
        game: state.game,
        nodes: state.nodes,
        edges: state.edges,
        textContent: state.textContent,
      }),
      // 历史记录限制
      limit: 100,
    },
  ),
);

// 时间旅行 store 访问 hook（使用 useStoreWithEqualityFn 实现响应式订阅）
import { useStoreWithEqualityFn } from 'zustand/traditional';

export function useTemporalStore<T>(selector: (state: TemporalState<TrackedState>) => T): T {
  return useStoreWithEqualityFn(useEditorStore.temporal, selector);
}

// 选择器 hooks（用于优化渲染）
export const useGame = () => useEditorStore((state) => state.game);
export const useNodes = () => useEditorStore((state) => state.nodes);
export const useEdges = () => useEditorStore((state) => state.edges);
export const useActiveTab = () => useEditorStore((state) => state.activeTab);
export const useViewMode = () => useEditorStore((state) => state.viewMode);
export const useChatOpen = () => useEditorStore((state) => state.chatOpen);
export const useSelectedNode = () => useEditorStore((state) => state.selectedNode);
export const useSelectedEdge = () => useEditorStore((state) => state.selectedEdge);
