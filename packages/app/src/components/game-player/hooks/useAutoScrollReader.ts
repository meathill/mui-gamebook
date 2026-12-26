'use client';

import { useEffect, useRef, useState } from 'react';

interface UseAutoScrollReaderOptions {
  currentSceneId: string;
  currentImageUrl: string | undefined;
  isPlaying: boolean;
  activeCueIndex: number;
}

/**
 * 经典播放器正文滚动控制 Hook：
 * - 检测是否滚到底部或内容无需滚动（解锁移动端带图场景选项）；
 * - 移动端带图场景自动滚动文本，用户交互后停止；
 * - 有声书当前朗读句变化时将 `[data-audiobook-active="true"]` 平滑滚入视口。
 */
export function useAutoScrollReader({
  currentSceneId,
  currentImageUrl,
  isPlaying,
  activeCueIndex,
}: UseAutoScrollReaderOptions) {
  const [hasReadAll, setHasReadAll] = useState(false);
  const [autoScrolling, setAutoScrolling] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<number | null>(null);

  function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    const target = e.currentTarget;
    const isAtBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 10;
    if (isAtBottom && !hasReadAll) {
      setHasReadAll(true);
    }
  }

  function handleUserInteraction() {
    if (autoScrolling) {
      setAutoScrolling(false);
    }
  }

  function resetReadProgress() {
    setHasReadAll(false);
    setAutoScrolling(true);
  }

  // 内容无需滚动时自动标记已读
  useEffect(() => {
    if (hasReadAll || !currentImageUrl) return;
    const el = contentRef.current;
    if (!el) return;
    if (el.scrollHeight <= el.clientHeight + 10) {
      setHasReadAll(true);
    }
  }, [currentSceneId, hasReadAll, currentImageUrl, isPlaying]);

  // 移动端自动滚动文本
  useEffect(() => {
    if (!autoScrolling || hasReadAll || !currentImageUrl) return;
    const el = contentRef.current;
    if (!el) return;

    let lastTime = 0;
    const speed = 40; // px per second

    const step = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = time - lastTime;
      lastTime = time;

      el.scrollTop += (speed * delta) / 1000;

      if (el.scrollHeight - el.scrollTop <= el.clientHeight + 10) {
        setHasReadAll(true);
        setAutoScrolling(false);
        return;
      }
      autoScrollRef.current = requestAnimationFrame(step);
    };

    const timeout = setTimeout(() => {
      autoScrollRef.current = requestAnimationFrame(step);
    }, 1000);

    return () => {
      clearTimeout(timeout);
      if (autoScrollRef.current) cancelAnimationFrame(autoScrollRef.current);
    };
  }, [autoScrolling, hasReadAll, currentImageUrl, currentSceneId, isPlaying]);

  // 有声书当前朗读句切换时把高亮元素滚入视口（兼容 jsdom）
  useEffect(() => {
    if (activeCueIndex < 0) return;
    const activeEl = contentRef.current?.querySelector('[data-audiobook-active="true"]');
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeCueIndex]);

  return {
    contentRef,
    hasReadAll,
    handleScroll,
    handleUserInteraction,
    resetReadProgress,
  };
}
