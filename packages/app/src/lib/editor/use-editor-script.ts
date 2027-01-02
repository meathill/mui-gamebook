'use client';

import { useState, type Dispatch, type SetStateAction } from 'react';
import { useEditorViewSync } from './use-editor-view-sync';
import type { Node, Edge } from '@xyflow/react';
import { useAutoSave, type SaveStatus } from '@/hooks/useAutoSave';
import { useEditorData } from './useEditorData';
import { useEditorStore } from './store';

interface EditorScriptOptions {
  id: string;
  nodes: Node[];
  edges: Edge[];
  setNodes: Dispatch<SetStateAction<Node[]>>;
  setEdges: Dispatch<SetStateAction<Edge[]>>;
}

export function useEditorScript({ id, nodes, edges, setNodes, setEdges }: EditorScriptOptions) {
  const activeTab = useEditorStore((s) => s.activeTab);
  const setViewMode = useEditorStore((s) => s.setViewMode);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const data = useEditorData({ id, setNodes });
  const {
    initialFlow,
    scanAndRegisterPendingOperations,
    textContent,
    setTextContent,
    originalGame,
    setOriginalGame,
    slug,
  } = data;
  const markSaved = useAutoSave({
    gameId: id,
    content: textContent,
    initialCloudContent: data.initialCloudContent,
    slug,
    ready: !data.loading && !!originalGame,
    onCloudSave: data.cloudSave,
    onStatusChange: setSaveStatus,
  });

  const sync = useEditorViewSync({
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

  async function handleSave() {
    // 流程图模式下，viewMode 是 visual；故事模式下是 text
    const viewMode = activeTab === 'flowchart' ? 'visual' : 'text';
    const saved = await data.handleSave(nodes, edges, viewMode);
    if (saved) markSaved(sync.currentDsl, slug);
    else setSaveStatus('unsaved');
  }

  async function handleImport(script: string) {
    await data.handleScriptImport(script, setNodes, setEdges, 'text', setViewMode);
  }

  return {
    ...data,
    ...sync,
    saveStatus,
    handleSave,
    handleImport,
  };
}
