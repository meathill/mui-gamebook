'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { LOCALE_BCP47, type Locale } from '@/i18n/config';
import { ArrowClockwiseIcon, SpinnerIcon } from '@phosphor-icons/react';
import { trackClientError } from '@mui-gamebook/site-common/utils';
import { Button } from '@/components/ui/button';
import { COMMENT_VENDOR_URLS, loadCommentModules, withRetryParam } from '@/lib/comment-vendor';

type Props = {
  postId: string;
};

type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

const SITE_ID = process.env.NEXT_PUBLIC_AWESOME_COMMENT_SITE_ID;
// awesomecomment.org 的 Turnstile 站点密钥（公开值）；传入后未登录用户可通过人机验证匿名评论
const TURNSTILE_SITE_KEY = '0x4AAAAAAEaTL6EjMBTPYdSS';

const CSS_STYLE_ID = 'awesome-comment-style';
// 组件自带 .ac-textarea 宽度是 clamp(3rem,20rem,100%)，固定约 20rem；改为占满容器
const COMMENT_CSS_OVERRIDES = `
#comment .awesome-comment { color-scheme: light; }
#comment .awesome-comment .ac-textarea { width: 100%; }
#comment .awesome-comment textarea { width: 100%; resize: vertical; }
`;

async function ensureCommentStyles(attempt: number): Promise<void> {
  if (document.getElementById(CSS_STYLE_ID)) return;

  try {
    const res = await fetch(withRetryParam(COMMENT_VENDOR_URLS.css, attempt));
    if (!res.ok) {
      throw new Error(`Failed to fetch Awesome Comment styles: HTTP ${res.status}`);
    }
    const css = await res.text();
    if (document.getElementById(CSS_STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = CSS_STYLE_ID;
    // 站点没有暗色模式：把 prefers-color-scheme:dark 改成永不匹配，让组件始终使用浅色主题
    style.textContent =
      css.replace(/prefers-color-scheme:\s*dark/g, 'prefers-color-scheme:no-dark') + COMMENT_CSS_OVERRIDES;
    document.head.appendChild(style);
  } catch (error) {
    console.error('Failed to load Awesome Comment styles:', error);
    trackClientError({
      type: 'caught',
      message: (error as Error).message || 'Failed to load Awesome Comment styles',
      context: 'comment-styles',
    });
  }
}

export default function Comment({ postId }: Props) {
  const t = useTranslations('game');
  const currentLocale = useLocale() as Locale;
  const [status, setStatus] = useState<LoadStatus>('idle');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
  const attemptRef = useRef(0);
  const requestIdRef = useRef(0);
  const isMountedRef = useRef(true);

  async function loadAndInit(attempt: number) {
    const requestId = ++requestIdRef.current;
    setStatus('loading');

    await ensureCommentStyles(attempt);

    try {
      const [authModule, commentModule] = await loadCommentModules(attempt);
      if (!isMountedRef.current || requestId !== requestIdRef.current || !containerRef.current) {
        return;
      }

      const auth = authModule.getInstance({
        googleId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID as string,
        root: 'https://awesomecomment.org/api/site/auth',
        prefix: 'acSaas',
      });

      containerRef.current.replaceChildren();
      commentModule.default.init(containerRef.current, {
        postId,
        siteId: SITE_ID as string,
        apiUrl: 'https://awesomecomment.org',
        awesomeAuth: auth,
        turnstileSiteKey: TURNSTILE_SITE_KEY,
        locale: LOCALE_BCP47[currentLocale],
      });

      setStatus('ready');
    } catch (error) {
      console.error('Failed to load Awesome Comment:', error);
      trackClientError({
        type: 'caught',
        message: (error as Error).message || 'Failed to load Awesome Comment',
        context: 'comment-init',
      });
      if (isMountedRef.current && requestId === requestIdRef.current) {
        setStatus('error');
      }
    }
  }

  function handleRetry() {
    attemptRef.current += 1;
    loadAndInit(attemptRef.current);
  }

  useEffect(() => {
    isMountedRef.current = true;
    initializedRef.current = false;
    attemptRef.current = 0;

    if (!wrapperRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && !initializedRef.current) {
        observer.disconnect();
        initializedRef.current = true;
        loadAndInit(0);
      }
    });
    observer.observe(wrapperRef.current);

    return () => {
      isMountedRef.current = false;
      requestIdRef.current += 1;
      observer.disconnect();
    };
  }, [postId]);

  return (
    <div
      id="comment"
      data-theme="light"
      ref={wrapperRef}
      className="mt-8 w-full min-h-50">
      {status === 'loading' && (
        <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
          <SpinnerIcon
            size={18}
            className="animate-spin"
          />
          <span>{t('commentsLoading')}</span>
        </div>
      )}
      {status === 'error' && (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-8 text-center">
          <p className="text-sm text-gray-600">{t('commentsLoadError')}</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRetry}>
            <ArrowClockwiseIcon size={16} />
            {t('commentsRetry')}
          </Button>
        </div>
      )}
      <div ref={containerRef} />
    </div>
  );
}
