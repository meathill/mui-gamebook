import { type Dispatch, type SetStateAction, useEffect, useMemo, useRef } from 'react';
import type { Edge, Node } from '@xyflow/react';
import { type Game, parse, stringify } from '@roudanio/parser';
import type { Tab } from '@/components/editor/EditorToolbar';
import { splitFrontmatter } from '@/lib/editor/dsl-tools/markdown';
import { updateScriptMetadata } from '@/lib/editor/script-metadata';
import { flowToGame, gameToFlow, type SceneNodeData } from '@/lib/editor/transformers';

interface UseEditorViewSyncParams {
  activeTab: Tab;
  setViewMode: (mode: 'visual' | 'text') => void;
  nodes: Node[];
  edges: Edge[];
  setNodes: Dispatch<SetStateAction<Node[]>>;
  setEdges: Dispatch<SetStateAction<Edge[]>>;
  originalGame: Game | null;
  setOriginalGame: Dispatch<SetStateAction<Game | null>>;
  textContent: string;
  setTextContent: Dispatch<SetStateAction<string>>;
  initialFlow: { nodes: Node[]; edges: Edge[] } | null;
  scanAndRegisterPendingOperations: (nodes: Node[]) => void;
}

export function useEditorViewSync({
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
}: UseEditorViewSyncParams) {
  useEffect(() => {
    if (initialFlow) {
      setNodes(initialFlow.nodes);
      setEdges(initialFlow.edges);
    }
  }, [initialFlow, setNodes, setEdges]);

  useEffect(() => {
    scanAndRegisterPendingOperations(nodes);
  }, [nodes, scanAndRegisterPendingOperations]);

  useEffect(() => {
    if (activeTab !== 'story' || !textContent.includes('pending://')) return;
    const parsed = parse(textContent);
    if (parsed.success) scanAndRegisterPendingOperations(gameToFlow(parsed.data).nodes);
  }, [activeTab, textContent, scanAndRegisterPendingOperations]);

  // 仅流程图修改反向生成 DSL；故事、AI 和素材回填直接更新文本。
  const originalGameRef = useRef(originalGame);
  originalGameRef.current = originalGame;
  // 切换视图时先从文本更新画布，避免旧画布覆盖最新正文（刻意不把 activeTab 放入依赖）。
  useEffect(() => {
    const game = originalGameRef.current;
    if (activeTab === 'flowchart' && game && nodes.length > 0) {
      const newGame = flowToGame(nodes as Node<SceneNodeData>[], edges, game);
      setTextContent(stringify(newGame));
    }
  }, [nodes, edges, setTextContent]);

  // flowchart 下侧栏改变量/角色时同步刷新 textContent，供自动保存与 tab 切换读取（刻意不依赖 activeTab）。
  useEffect(() => {
    if (activeTab !== 'flowchart' || !originalGame || nodes.length === 0) return;
    const newGame = flowToGame(nodes as Node<SceneNodeData>[], edges, originalGame);
    setTextContent(stringify(newGame));
  }, [originalGame, setTextContent]);

  const currentDsl = useMemo(() => {
    if (activeTab !== 'flowchart') return textContent;
    if (!originalGame || nodes.length === 0) return textContent;
    return stringify(flowToGame(nodes as Node<SceneNodeData>[], edges, originalGame));
  }, [activeTab, textContent, originalGame, nodes, edges]);

  // 切换到流程图 tab 时，同步 textContent → nodes/edges
  useEffect(() => {
    if (activeTab === 'flowchart' && textContent && originalGame) {
      const result = parse(textContent);
      if (result.success) {
        setOriginalGame((prev) => ({ ...result.data, ...prev, scenes: result.data.scenes }));
        const flow = gameToFlow(result.data);
        setNodes(flow.nodes);
        setEdges(flow.edges);
        setViewMode('visual');
      }
    } else if (activeTab === 'story') {
      setViewMode('text');
    }
  }, [activeTab]);

  function handleStoryChange(content: string) {
    setTextContent(content);
    if (splitFrontmatter(content).frontmatter === splitFrontmatter(textContent).frontmatter) return;
    const parsed = parse(content);
    if (parsed.success) setOriginalGame((previous) => (previous ? { ...previous, ...parsed.data } : parsed.data));
  }

  function handleSidebarChange(updater: (game: Game) => Game) {
    if (!originalGame) return;
    const game = updater(originalGame);
    setOriginalGame(game);
    if (activeTab === 'story') setTextContent((current) => updateScriptMetadata(current, game));
  }

  return {
    currentDsl,
    handleStoryChange,
    handleSidebarChange,
  };
}
