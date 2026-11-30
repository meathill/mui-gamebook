import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ErrorReporter from '@/components/error-reporter';

describe('ErrorReporter', () => {
  beforeEach(() => {
    vi.stubEnv('NODE_ENV', 'production');
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
    delete (window as unknown as { gtag?: unknown }).gtag;
  });

  it('捕获 window error 并上报 message/来源/行列号', () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    render(<ErrorReporter />);

    const event = new ErrorEvent('error', {
      message: 'boom',
      filename: 'https://muistory.com/_next/static/chunks/app.js',
      lineno: 12,
      colno: 34,
      error: new Error('boom'),
    });
    window.dispatchEvent(event);

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith(
      'event',
      'client_error',
      expect.objectContaining({
        error_type: 'window',
        error_message: 'boom',
        error_source: 'https://muistory.com/_next/static/chunks/app.js',
        error_line: 12,
        error_column: 34,
      }),
    );
  });

  it('捕获 unhandledrejection（字符串 reason 也能上报）', () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    render(<ErrorReporter />);

    const event = new Event('unhandledrejection') as Event & { reason?: unknown };
    event.reason = 'raw rejection';
    window.dispatchEvent(event);

    expect(gtag).toHaveBeenCalledWith(
      'event',
      'client_error',
      expect.objectContaining({ error_type: 'unhandledrejection', error_message: 'raw rejection' }),
    );
  });

  it('忽略没有 message 的资源加载错误', () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    render(<ErrorReporter />);

    // 资源加载错误是普通 Event，没有 message
    window.dispatchEvent(new Event('error'));

    expect(gtag).not.toHaveBeenCalled();
  });

  it('忽略浏览器扩展脚本抛出的错误', () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    render(<ErrorReporter />);

    window.dispatchEvent(
      new ErrorEvent('error', {
        message: 'extension boom',
        filename: 'chrome-extension://abc/content.js',
        error: new Error('extension boom'),
      }),
    );

    expect(gtag).not.toHaveBeenCalled();
  });

  it('卸载后不再监听', () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    const { unmount } = render(<ErrorReporter />);
    unmount();

    window.dispatchEvent(new ErrorEvent('error', { message: 'after unmount' }));

    expect(gtag).not.toHaveBeenCalled();
  });

  it('非生产构建不注册监听', () => {
    vi.stubEnv('NODE_ENV', 'development');
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    render(<ErrorReporter />);

    window.dispatchEvent(new ErrorEvent('error', { message: 'dev boom' }));

    expect(gtag).not.toHaveBeenCalled();
  });
});
