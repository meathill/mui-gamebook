'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { parse, stringify } from '@roudanio/parser';
import { gameToFlow, flowToGame, replaceEditorSceneAssetUrl, SceneNodeData } from '@/lib/editor/transformers';
import { pendingOperationsManager, isPlaceholderUrl, extractOperationId } from '@/lib/pending-operations-manager';
import { loadDraft, clearDraft } from '@/hooks/useAutoSave';
import { useDialog } from '@/components/Dialog';
import { trackPublishStory } from '@mui-gamebook/site-common/utils';
import { bindGameIdToSession, getGameSessionId } from '@/lib/editor/game-session';
import type { Game } from '@roudanio/parser/src/types';
import type { Node, Edge } from '@xyflow/react';
import { replacePendingAssetInScript, updateScriptMetadata } from './script-metadata';
import { useEditorPersistence } from './use-editor-persistence';

// 扩展 Game 类型，添加编辑器特有的字段
export interface EditorGame extends Game {
  storyPrompt?: string;
  mediaAssistanceEnabled?: boolean;
  mediaPlanningConfirmed?: boolean;
  canEnableMediaAssistance?: boolean;
}

interface UseEditorDataProps {
  id: string;
  setNodes: (fn: (nodes: Node[]) => Node[]) => void;
}

interface UseEditorDataReturn {
  originalGame: EditorGame | null;
  updateSettings: (game: EditorGame) => void;
  setOriginalGame: React.Dispatch<React.SetStateAction<EditorGame | null>>;
  slug: string;
  setSlug: React.Dispatch<React.SetStateAction<string>>;
  initialCloudContent: string;
  textContent: string;
  setTextContent: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  saving: boolean;
  error: string;
  handleSave: (nodes: Node[], edges: Edge[], viewMode: 'visual' | 'text') => Promise<boolean>;
  /** 静默云端保存（自动保存用），不弹 dialog */
  cloudSave: (content: string, slug: string) => Promise<boolean>;
  handleGenerateAssets: () => Promise<void>;
  handleScriptImport: (
    script: string,
    setNodes: (nodes: Node[]) => void,
    setEdges: (edges: Edge[]) => void,
    viewMode: 'visual' | 'text',
    setViewMode: (mode: 'visual' | 'text') => void,
  ) => Promise<void>;
  initialFlow: { nodes: Node[]; edges: Edge[] } | null;
  scanAndRegisterPendingOperations: (nodes: Node[]) => void;
}

export function useEditorData({ id, setNodes }: UseEditorDataProps): UseEditorDataReturn {
  const t = useTranslations('editor.data');
  const dialog = useDialog();
  const { revisionRef, persist } = useEditorPersistence(id, {
    conflict: t('cloudConflict'),
    slugTaken: t('slugTaken'),
    saveFailed: t('saveFailed'),
  });
  const conflictNotifiedRef = useRef(false);

  const [originalGame, setOriginalGame] = useState<EditorGame | null>(null);
  const [slug, setSlug] = useState('');
  const [initialCloudContent, setInitialCloudContent] = useState('');
  const [textContent, setTextContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [initialFlow, setInitialFlow] = useState<{ nodes: Node[]; edges: Edge[] } | null>(null);

  const registeredOperationsRef = useRef<Set<number>>(new Set());
  // 发布去重基线：加载时的发布状态。只有 草稿(false)→已发布(true) 的跃迁才上报
  // publish_story，已发布状态下的普通保存不再重复上报。
  const wasPublishedRef = useRef<boolean | null>(null);

  // 处理 pending 操作完成的回调
  const handleOperationComplete = useCallback(
    (operationId: number, result: { status: 'completed' | 'failed'; url?: string; error?: string }) => {
      const pendingUrl = `pending://${operationId}`;
      setTextContent((current) =>
        replacePendingAssetInScript(current, pendingUrl, result.status === 'completed' ? result.url : undefined),
      );

      setNodes((currentNodes) => {
        return currentNodes.map((node) => {
          const nodeData = node.data as SceneNodeData;
          if (!nodeData.assets) return node;

          const hasThisOperation = nodeData.assets.some(
            (entry) => 'url' in entry.asset && entry.asset.url === pendingUrl,
          );

          if (!hasThisOperation) return node;

          const nextUrl = result.status === 'completed' ? result.url : undefined;
          const newAssets = replaceEditorSceneAssetUrl(nodeData.assets, pendingUrl, nextUrl);

          return { ...node, data: { ...nodeData, assets: newAssets } };
        });
      });

      if (result.status === 'failed') {
        dialog.error(t('videoFailed', { error: result.error || t('unknownError') }));
      }

      registeredOperationsRef.current.delete(operationId);
    },
    [setNodes, dialog, t],
  );

  // 加载游戏数据 + 草稿恢复检测
  useEffect(() => {
    if (!id) return;
    getGameSessionId(id);

    fetch(`/api/cms/games/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Failed to load game');
        const data = (await res.json()) as {
          content: string;
          slug: string;
          storyPrompt?: string;
          updatedAt: string | number;
          revision?: number;
        } & Game;
        revisionRef.current = data.revision;

        // 检测本地草稿
        const draft = loadDraft(id);
        const cloudUpdatedAt =
          typeof data.updatedAt === 'string' ? new Date(data.updatedAt).getTime() : (data.updatedAt as number) * 1000; // 整数时间戳为秒级

        let contentToUse = data.content;

        if (draft && draft.content !== data.content && draft.savedAt > cloudUpdatedAt) {
          // 本地草稿比云端更新，提示用户
          const useLocal = await dialog.confirm(t('restoreDraftMessage'), t('restoreDraftTitle'));
          if (useLocal) {
            contentToUse = draft.content;
          } else {
            clearDraft(id);
          }
        } else if (draft) {
          // 草稿不比云端新，清理掉
          clearDraft(id);
        }

        const result = parse(contentToUse);
        if (result.success) {
          setOriginalGame(
            contentToUse === data.content ? { ...result.data, ...data } : { ...data, ...result.data, slug: data.slug },
          );
          if (wasPublishedRef.current === null) {
            wasPublishedRef.current = Boolean(data.published);
          }
          setSlug(data.slug);
          setInitialCloudContent(data.content);
          setTextContent(contentToUse);
          const flow = gameToFlow(result.data);
          setInitialFlow(flow);
        } else {
          throw new Error(`Parse error: ${result.error}`);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // 扫描节点中的 pending URL 并注册到管理器
  const scanAndRegisterPendingOperations = useCallback(
    (nodes: Node[]) => {
      nodes.forEach((node) => {
        const nodeData = node.data as SceneNodeData;
        if (!nodeData.assets) return;

        nodeData.assets.forEach((entry) => {
          if ('url' in entry.asset && entry.asset.url && isPlaceholderUrl(entry.asset.url)) {
            const operationId = extractOperationId(entry.asset.url);
            if (operationId && !registeredOperationsRef.current.has(operationId)) {
              registeredOperationsRef.current.add(operationId);
              pendingOperationsManager.register(operationId, handleOperationComplete);
            }
          }
        });
      });
    },
    [handleOperationComplete],
  );

  function updateSettings(game: EditorGame) {
    setOriginalGame(game);
    if (!game.title?.trim()) return;
    setTextContent((current) => updateScriptMetadata(current, game));
  }

  async function handleSave(nodes: Node[], edges: Edge[], viewMode: 'visual' | 'text'): Promise<boolean> {
    if (!originalGame) return false;
    setSaving(true);

    try {
      if (!originalGame.title?.trim()) throw new Error(t('titleRequired'));
      if (!slug) throw new Error(t('slugRequired'));
      const content =
        viewMode === 'visual'
          ? stringify(flowToGame(nodes as Node<SceneNodeData>[], edges, originalGame))
          : textContent;
      const result = parse(content);
      if (!result.success) throw new Error(t('invalidStory', { error: result.error }));
      const gameToSave = result.data;
      if (viewMode === 'visual') setTextContent(content);

      const saveResult = await persist(content, slug, {
        mediaAssistanceEnabled: originalGame.mediaAssistanceEnabled,
        mediaPlanningConfirmed: originalGame.mediaPlanningConfirmed,
      });
      if (saveResult.slug) {
        setSlug((current) => (current === slug ? saveResult.slug! : current));
      }
      conflictNotifiedRef.current = false;
      bindGameIdToSession(id);
      // GA4 关键事件 publish_story：只在草稿→已发布的跃迁时上报一次。
      // 下架后重新发布会再次上报（新的跃迁）；已发布状态的普通保存不上报。
      const nowPublished = Boolean(gameToSave.published);
      if (nowPublished && wasPublishedRef.current === false) {
        trackPublishStory({ gameId: id, slug: saveResult.slug ?? slug });
      }
      wasPublishedRef.current = nowPublished;
      await dialog.success(t('saveSuccess'));
      return true;
    } catch (err) {
      await dialog.error((err as Error).message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  // 定时保存失败时仅提示一次需要作者处理的冲突。
  async function cloudSave(contentToSave: string, slugToSave: string): Promise<boolean> {
    // 切换发布状态需要手动确认，不能因为定时保存就把草稿公开。
    if (!originalGame?.title?.trim() || !slugToSave) return false;
    const parsed = parse(contentToSave);
    if (!parsed.success || Boolean(parsed.data.published) !== wasPublishedRef.current) return false;
    try {
      const result = await persist(contentToSave, slugToSave, {
        mediaAssistanceEnabled: originalGame.mediaAssistanceEnabled,
        mediaPlanningConfirmed: originalGame.mediaPlanningConfirmed,
      });
      if (result.slug) {
        setSlug((current) => (current === slugToSave ? result.slug! : current));
      }
      conflictNotifiedRef.current = false;
      bindGameIdToSession(id);
      return true;
    } catch (error) {
      if (
        error instanceof Error &&
        (error.message === t('cloudConflict') || error.message === t('slugTaken')) &&
        !conflictNotifiedRef.current
      ) {
        conflictNotifiedRef.current = true;
        void dialog.error(error.message);
      }
      return false;
    }
  }

  async function handleGenerateAssets(): Promise<void> {
    const confirmed = await dialog.confirm(t('batchAssetsConfirm'));
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/cms/games/${id}/batch-generate-assets`, { method: 'POST' });
      const data = (await res.json()) as { updatedCount?: number; error?: string };
      if (res.ok) {
        await dialog.success(t('batchAssetsSuccess', { count: data.updatedCount ?? 0 }));
        window.location.reload();
      } else {
        throw new Error(data.error);
      }
    } catch (e) {
      await dialog.error(t('batchAssetsFailed', { error: (e as Error).message }));
    }
  }

  async function handleScriptImport(
    script: string,
    setNodesCallback: (nodes: Node[]) => void,
    setEdgesCallback: (edges: Edge[]) => void,
    viewMode: 'visual' | 'text',
    setViewMode: (mode: 'visual' | 'text') => void,
  ): Promise<void> {
    const result = parse(script);
    if (result.success) {
      setOriginalGame((prev) => ({ ...prev, ...result.data }));
      setTextContent(script);
      const flow = gameToFlow(result.data);
      setNodesCallback(flow.nodes);
      setEdgesCallback(flow.edges);
      if (viewMode === 'text') {
        setViewMode('visual');
      }
    } else {
      await dialog.error(t('importInvalid', { error: result.error }));
    }
  }

  return {
    originalGame,
    updateSettings,
    setOriginalGame,
    slug,
    setSlug,
    initialCloudContent,
    textContent,
    setTextContent,
    loading,
    saving,
    error,
    handleSave,
    cloudSave,
    handleGenerateAssets,
    handleScriptImport,
    initialFlow,
    scanAndRegisterPendingOperations,
  };
}
