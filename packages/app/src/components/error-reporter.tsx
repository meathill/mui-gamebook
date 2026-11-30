'use client';

import { useEffect } from 'react';
import { trackClientError } from '@mui-gamebook/site-common/utils';

/** 浏览器扩展注入的脚本抛错也会冒到页面 window；它们不属于产品问题，上报只会制造噪音 */
const EXTENSION_PROTOCOLS = ['chrome-extension:', 'moz-extension:', 'safari-extension:', 'safari-web-extension:'];

function isExtensionSource(source: string): boolean {
  return EXTENSION_PROTOCOLS.some((protocol) => source.startsWith(protocol));
}

/** unhandledrejection 的 reason 可能是任意值（字符串、对象、undefined），安全地变成可上报的 message */
function describeRejection(reason: unknown): string {
  if (reason instanceof Error) return reason.message;
  if (typeof reason === 'string') return reason;
  try {
    return JSON.stringify(reason).slice(0, 300);
  } catch {
    return String(reason);
  }
}

/**
 * 全局前端错误上报（issue #37）。
 *
 * Clarity 的 JavaScript errors 卡片对跨域脚本只能记录 "Script error."，没有 message 和来源。
 * 这里在客户端监听 window error / unhandledrejection，把能拿到的信息（message、脚本 URL、行列号）
 * 通过 GA4 client_error 事件落库；React 错误边界与业务 catch 另行调用 trackClientError。
 *
 * 边界：
 * - 仅生产构建注册，避免本地开发和测试污染 GA4
 * - 资源加载错误（img/script 404）没有 message，不在这里报
 * - 跨域且无 CORS 的脚本仍可能只有 "Script error." + 空来源，属浏览器安全策略
 */
export default function ErrorReporter() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;

    function handleError(event: ErrorEvent) {
      if (!event.message) return;
      if (event.filename && isExtensionSource(event.filename)) return;
      trackClientError({
        type: 'window',
        message: event.message,
        source: event.filename || undefined,
        line: event.lineno || undefined,
        column: event.colno || undefined,
      });
    }

    function handleRejection(event: PromiseRejectionEvent) {
      trackClientError({
        type: 'unhandledrejection',
        message: describeRejection(event.reason) || 'Unhandled promise rejection',
      });
    }

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleRejection);
    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);

  return null;
}
