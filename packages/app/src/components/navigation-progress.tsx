'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

// 兜底：导航一直没完成（断网/接口挂起）时别让进度条永远转下去
const HIDE_TIMEOUT_MS = 10_000;

function findAnchor(target: EventTarget | null): HTMLAnchorElement | null {
  if (!(target instanceof Element)) return null;
  const anchor = target.closest('a[href]');
  return anchor instanceof HTMLAnchorElement ? anchor : null;
}

/** 只跟踪真正会换页的站内链接，外部链接、下载、新窗口、同页 hash 都不算导航。 */
function shouldTrackClick(event: MouseEvent, anchor: HTMLAnchorElement): boolean {
  if (event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if (anchor.target && anchor.target !== '_self') return false;
  if (anchor.hasAttribute('download')) return false;

  const url = new URL(anchor.href, window.location.href);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  if (url.origin !== window.location.origin) return false;
  return url.pathname !== window.location.pathname || url.search !== window.location.search;
}

/**
 * 站内导航的顶部进度条。
 *
 * App Router 在 RSC 响应回来之前不会切换页面，destination 慢（动态路由、跨境移动网络）时
 * 点击后页面毫无变化，用户会以为没点中而反复点击（Clarity 记为死点击，issue #31）。
 * 点击瞬间给出反馈，pathname 变化即收起。
 */
export default function NavigationProgress() {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const anchor = findAnchor(event.target);
      if (!anchor || !shouldTrackClick(event, anchor)) return;

      window.clearTimeout(timeoutRef.current);
      setIsNavigating(true);
      timeoutRef.current = window.setTimeout(() => setIsNavigating(false), HIDE_TIMEOUT_MS);
    }

    function handlePopState() {
      setIsNavigating(false);
    }

    document.addEventListener('click', handleClick, true);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('popstate', handlePopState);
      window.clearTimeout(timeoutRef.current);
    };
  }, []);

  // pathname 变化表示目标页已到达，收起进度条
  useEffect(() => {
    window.clearTimeout(timeoutRef.current);
    setIsNavigating(false);
  }, [pathname]);

  if (!isNavigating) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-0.5 overflow-hidden bg-primary/20">
      <div className="h-full w-1/3 animate-[navigation-progress_1.1s_ease-in-out_infinite] bg-primary motion-reduce:w-full motion-reduce:animate-none" />
    </div>
  );
}
