import fs from 'node:fs';
import path from 'node:path';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Comment from '@/components/Comment';
import * as commentVendor from '@/lib/comment-vendor';
import zhMessages from '../../src/i18n/messages/zh.json';

const mockTrackClientError = vi.fn();

vi.mock('@mui-gamebook/site-common/utils', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@mui-gamebook/site-common/utils')>();
  return {
    ...actual,
    trackClientError: (...args: Parameters<typeof actual.trackClientError>) => mockTrackClientError(...args),
  };
});

const APP_ROOT = path.resolve(__dirname, '../..');
const PUBLIC_DIR = path.join(APP_ROOT, 'public');

function walkFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

function renderComment(postId = 'test-story') {
  return render(
    <NextIntlClientProvider
      messages={zhMessages}
      locale="zh">
      <Comment postId={postId} />
    </NextIntlClientProvider>,
  );
}

function installIntersectionObserverMock() {
  const original = globalThis.IntersectionObserver;
  let latestCallback: IntersectionObserverCallback | null = null;
  const disconnect = vi.fn();
  const observe = vi.fn();

  class MockIntersectionObserver {
    constructor(callback: IntersectionObserverCallback) {
      latestCallback = callback;
    }
    observe = observe;
    unobserve = vi.fn();
    disconnect = disconnect;
    takeRecords = () => [];
  }

  globalThis.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;

  return {
    observe,
    disconnect,
    restore() {
      globalThis.IntersectionObserver = original;
    },
    trigger(isIntersecting: boolean) {
      if (!latestCallback) {
        throw new Error('IntersectionObserver callback not registered');
      }
      latestCallback([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver);
    },
  };
}

describe('Comment 同源自托管与失败降级', () => {
  let restoreObserver: (() => void) | null = null;

  beforeEach(() => {
    vi.clearAllMocks();
    document.getElementById('awesome-comment-style')?.remove();
  });

  afterEach(() => {
    restoreObserver?.();
    restoreObserver = null;
    document.getElementById('awesome-comment-style')?.remove();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe('静态资源完整性与零 unpkg 守护', () => {
    it('COMMENT_VENDOR_URLS 指向的文件均存在于 public 目录，且相对 chunk 导入完整', () => {
      for (const relativeUrl of Object.values(commentVendor.COMMENT_VENDOR_URLS)) {
        expect(relativeUrl.startsWith('/vendor/')).toBe(true);
        const filePath = path.join(PUBLIC_DIR, relativeUrl);
        expect(fs.existsSync(filePath), `缺少文件: ${filePath}`).toBe(true);
        expect(fs.statSync(filePath).size).toBeGreaterThan(0);
      }

      const commentDir = path.dirname(path.join(PUBLIC_DIR, commentVendor.COMMENT_VENDOR_URLS.comment));
      const jsFiles = fs.readdirSync(commentDir).filter((name) => name.endsWith('.js'));
      const importRegex = /(?:from|import)\s*['"](\.\/[^'"]+\.js)['"]/g;

      for (const file of jsFiles) {
        const content = fs.readFileSync(path.join(commentDir, file), 'utf-8');
        let match = importRegex.exec(content);
        while (match !== null) {
          const depPath = path.join(commentDir, match[1]);
          expect(fs.existsSync(depPath), `${file} 引用了缺失的 chunk: ${match[1]}`).toBe(true);
          match = importRegex.exec(content);
        }
        importRegex.lastIndex = 0;
      }
    });

    it('vendor 资源与评论加载源码中均不含 unpkg.com', () => {
      const vendorFiles = walkFiles(path.join(PUBLIC_DIR, 'vendor'));
      expect(vendorFiles.length).toBeGreaterThanOrEqual(9);
      for (const file of vendorFiles) {
        const content = fs.readFileSync(file, 'utf-8');
        expect(content).not.toContain('unpkg.com');
      }

      const commentSrc = fs.readFileSync(path.join(APP_ROOT, 'src/components/Comment.tsx'), 'utf-8');
      const loaderSrc = fs.readFileSync(path.join(APP_ROOT, 'src/lib/comment-vendor.ts'), 'utf-8');
      expect(commentSrc).not.toContain('unpkg.com');
      expect(loaderSrc).not.toContain('unpkg.com');
    });
  });

  describe('withRetryParam', () => {
    it('attempt 为 0 时返回原 URL，大于 0 时追加 ?retry=N', () => {
      expect(commentVendor.withRetryParam('/vendor/a.js', 0)).toBe('/vendor/a.js');
      expect(commentVendor.withRetryParam('/vendor/a.js', 1)).toBe('/vendor/a.js?retry=1');
      expect(commentVendor.withRetryParam('/vendor/a.js', 2)).toBe('/vendor/a.js?retry=2');
    });
  });

  it('未进入视口时不触发 CSS 请求与模块加载', () => {
    const observer = installIntersectionObserverMock();
    restoreObserver = observer.restore;
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const loadSpy = vi.spyOn(commentVendor, 'loadCommentModules');

    renderComment();

    expect(observer.observe).toHaveBeenCalledTimes(1);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(loadSpy).not.toHaveBeenCalled();
  });

  it('进入视口后从同源加载样式与模块并初始化评论区', async () => {
    const observer = installIntersectionObserverMock();
    restoreObserver = observer.restore;
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => '@media (prefers-color-scheme: dark) { .ac { color: #fff; } }',
    });
    vi.stubGlobal('fetch', fetchMock);

    const authInstance = { token: 'mock-auth' };
    const getInstance = vi.fn().mockReturnValue(authInstance);
    const init = vi.fn();
    const loadSpy = vi
      .spyOn(commentVendor, 'loadCommentModules')
      .mockResolvedValue([{ getInstance }, { default: { init } }]);

    renderComment('story-123');

    await act(async () => {
      observer.trigger(true);
    });

    await waitFor(() => {
      expect(init).toHaveBeenCalledTimes(1);
    });

    expect(fetchMock).toHaveBeenCalledWith(commentVendor.COMMENT_VENDOR_URLS.css);
    expect(loadSpy).toHaveBeenCalledWith(0);

    const styleEl = document.getElementById('awesome-comment-style');
    expect(styleEl).not.toBeNull();
    expect(styleEl?.textContent).toContain('prefers-color-scheme:no-dark');
    expect(styleEl?.textContent).toContain('#comment .awesome-comment .ac-textarea { width: 100%; }');

    expect(getInstance).toHaveBeenCalledWith(
      expect.objectContaining({
        root: 'https://awesomecomment.org/api/site/auth',
        prefix: 'acSaas',
      }),
    );
    expect(init).toHaveBeenCalledWith(
      expect.any(HTMLDivElement),
      expect.objectContaining({
        postId: 'story-123',
        apiUrl: 'https://awesomecomment.org',
        awesomeAuth: authInstance,
        turnstileSiteKey: '0x4AAAAAAEaTL6EjMBTPYdSS',
      }),
    );
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.queryByText('评论加载中...')).not.toBeInTheDocument();
  });

  it('模块加载失败时上报 client_error 并渲染可见错误提示与重试按钮', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const observer = installIntersectionObserverMock();
    restoreObserver = observer.restore;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () => '.ac {}',
      }),
    );
    vi.spyOn(commentVendor, 'loadCommentModules').mockRejectedValue(new Error('Failed to fetch module'));

    renderComment();

    await act(async () => {
      observer.trigger(true);
    });

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('评论区加载失败，请检查网络后重试');
    expect(screen.getByRole('button', { name: '点击重试' })).toBeInTheDocument();

    expect(mockTrackClientError).toHaveBeenCalledWith({
      type: 'caught',
      message: 'Failed to fetch module',
      context: 'comment-init',
    });
  });

  it('首次失败后点击重试带 ?retry=1 重新加载并成功恢复', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const observer = installIntersectionObserverMock();
    restoreObserver = observer.restore;
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('Network offline'))
      .mockResolvedValueOnce({
        ok: true,
        text: async () => '.ac-ok { color: black; }',
      });
    vi.stubGlobal('fetch', fetchMock);

    const init = vi.fn();
    const loadSpy = vi
      .spyOn(commentVendor, 'loadCommentModules')
      .mockRejectedValueOnce(new Error('Load failed'))
      .mockResolvedValueOnce([{ getInstance: vi.fn().mockReturnValue({}) }, { default: { init } }]);

    renderComment('retry-story');

    await act(async () => {
      observer.trigger(true);
    });

    const retryButton = await screen.findByRole('button', { name: '点击重试' });
    expect(document.getElementById('awesome-comment-style')).toBeNull();

    fireEvent.click(retryButton);

    await waitFor(() => {
      expect(init).toHaveBeenCalledTimes(1);
    });

    expect(fetchMock).toHaveBeenNthCalledWith(1, commentVendor.COMMENT_VENDOR_URLS.css);
    expect(fetchMock).toHaveBeenNthCalledWith(2, `${commentVendor.COMMENT_VENDOR_URLS.css}?retry=1`);
    expect(loadSpy).toHaveBeenNthCalledWith(1, 0);
    expect(loadSpy).toHaveBeenNthCalledWith(2, 1);

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(document.getElementById('awesome-comment-style')?.textContent).toContain('.ac-ok { color: black; }');
  });

  it('样式请求返回 HTTP 非 200 时上报 comment-styles 且不留下空 style 标签', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const observer = installIntersectionObserverMock();
    restoreObserver = observer.restore;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );
    const init = vi.fn();
    vi.spyOn(commentVendor, 'loadCommentModules').mockResolvedValue([
      { getInstance: vi.fn().mockReturnValue({}) },
      { default: { init } },
    ]);

    renderComment();

    await act(async () => {
      observer.trigger(true);
    });

    await waitFor(() => {
      expect(init).toHaveBeenCalledTimes(1);
    });

    expect(document.getElementById('awesome-comment-style')).toBeNull();
    expect(mockTrackClientError).toHaveBeenCalledWith({
      type: 'caught',
      message: 'Failed to fetch Awesome Comment styles: HTTP 500',
      context: 'comment-styles',
    });
  });

  it('加载过程中卸载组件时不会执行 init', async () => {
    const observer = installIntersectionObserverMock();
    restoreObserver = observer.restore;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () => '.ac {}',
      }),
    );

    let resolveModules!: (value: [commentVendor.AwesomeAuthModule, commentVendor.AwesomeCommentModule]) => void;
    const pendingModules = new Promise<[commentVendor.AwesomeAuthModule, commentVendor.AwesomeCommentModule]>(
      (resolve) => {
        resolveModules = resolve;
      },
    );
    const init = vi.fn();
    vi.spyOn(commentVendor, 'loadCommentModules').mockReturnValue(pendingModules);

    const { unmount } = renderComment();

    await act(async () => {
      observer.trigger(true);
    });

    unmount();

    await act(async () => {
      resolveModules([{ getInstance: vi.fn().mockReturnValue({}) }, { default: { init } }]);
      await pendingModules;
    });

    expect(init).not.toHaveBeenCalled();
  });
});
