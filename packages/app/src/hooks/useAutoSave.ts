'use client';

import { useEffect, useRef, useCallback } from 'react';

// localStorage 草稿结构
interface Draft {
  content: string;
  savedAt: number; // Unix 毫秒时间戳
}

const DRAFT_KEY_PREFIX = 'editor-draft-';
const LOCAL_DEBOUNCE_MS = 1000; // 编辑后 1s 保存到 localStorage
const CLOUD_INTERVAL_MS = 20_000; // 云端同步间隔 20s

export type SaveStatus = 'saved' | 'saving' | 'unsaved';

interface UseAutoSaveOptions {
  gameId: string;
  initialCloudContent?: string;
  content: string;
  slug: string;
  /** 是否已完成初始加载（避免加载过程中触发保存） */
  ready: boolean;
  /** 云端保存函数，返回是否成功 */
  onCloudSave: (content: string, slug: string) => Promise<boolean>;
  /** 保存状态变更回调 */
  onStatusChange?: (status: SaveStatus) => void;
}

// ---- localStorage 草稿操作 ----

function getDraftKey(gameId: string): string {
  return `${DRAFT_KEY_PREFIX}${gameId}`;
}

export function loadDraft(gameId: string): Draft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(getDraftKey(gameId));
    if (raw) return JSON.parse(raw) as Draft;
  } catch {
    // ignore
  }
  return null;
}

export function saveDraft(gameId: string, content: string): void {
  if (typeof window === 'undefined') return;
  try {
    const draft: Draft = { content, savedAt: Date.now() };
    localStorage.setItem(getDraftKey(gameId), JSON.stringify(draft));
  } catch {
    // ignore — localStorage 满或不可用
  }
}

export function clearDraft(gameId: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(getDraftKey(gameId));
  } catch {
    // ignore
  }
}

// ---- Hook ----

export function useAutoSave({
  gameId,
  content,
  initialCloudContent,
  slug,
  ready,
  onCloudSave,
  onStatusChange,
}: UseAutoSaveOptions) {
  const savedRef = useRef<{ content: string; slug: string } | null>(null);
  const latest = useRef({ content, slug, onCloudSave });
  latest.current = { content, slug, onCloudSave };

  const markSaved = useCallback(
    (savedContent: string, savedSlug: string) => {
      savedRef.current = { content: savedContent, slug: savedSlug };
      const isCurrent = latest.current.content === savedContent && latest.current.slug === savedSlug;
      if (isCurrent) clearDraft(gameId);
      onStatusChange?.(isCurrent ? 'saved' : 'unsaved');
    },
    [gameId, onStatusChange],
  );

  useEffect(() => {
    if (!ready || !gameId) return;
    savedRef.current = { content: initialCloudContent ?? latest.current.content, slug: latest.current.slug };
    function handleBeforeUnload() {
      if (latest.current.content !== savedRef.current?.content) saveDraft(gameId, latest.current.content);
    }
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [gameId, ready, initialCloudContent]);

  useEffect(() => {
    if (!ready || !gameId) return;
    const saved = savedRef.current;
    const isSaved = saved?.content === content && saved.slug === slug;
    onStatusChange?.(isSaved ? 'saved' : 'unsaved');
    if (saved?.content === content) return;
    const timer = setTimeout(() => {
      if (savedRef.current?.content !== content) saveDraft(gameId, content);
    }, LOCAL_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [content, slug, gameId, ready, onStatusChange]);

  // 以固定间隔读取最新值，输入和状态更新不会反复重置计时器。
  useEffect(() => {
    if (!ready || !gameId) return;
    let cancelled = false;
    let timer = setTimeout(sync, CLOUD_INTERVAL_MS);
    async function sync() {
      const current = latest.current;
      const saved = savedRef.current;
      if (current.content !== saved?.content || current.slug !== saved.slug) {
        onStatusChange?.('saving');
        try {
          const success = await current.onCloudSave(current.content, current.slug);
          if (cancelled) return;
          if (success) markSaved(current.content, current.slug);
          else onStatusChange?.('unsaved');
        } catch {
          if (!cancelled) onStatusChange?.('unsaved');
        }
      }
      if (!cancelled) timer = setTimeout(sync, CLOUD_INTERVAL_MS);
    }
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [ready, gameId, markSaved, onStatusChange]);

  return markSaved;
}
