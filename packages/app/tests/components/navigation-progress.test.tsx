import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { usePathnameMock } = vi.hoisted(() => ({
  usePathnameMock: vi.fn(() => '/'),
}));

vi.mock('next/navigation', () => ({
  usePathname: usePathnameMock,
}));

import { formatToolContent } from '@/components/editor/ChatPanel/message-bubble';
import { getPlayShareUrl } from '@/components/game-player/share-url';
import NavigationProgress from '@/components/navigation-progress';

describe('NavigationProgress 站内导航顶部进度条', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    usePathnameMock.mockReturnValue('/');
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('仅对站内换页链接显示进度条，忽略新窗口、下载、修饰键与同页 hash，并在路由到达或超时后收起', () => {
    const { container, rerender } = render(
      <div>
        <NavigationProgress />
        <a
          data-testid="internal"
          href="/games">
          游戏库
        </a>
        <a
          data-testid="same-hash"
          href="/#faq">
          同页锚点
        </a>
        <a
          data-testid="new-tab"
          href="/pricing"
          target="_blank">
          新窗口
        </a>
        <a
          data-testid="download"
          href="/DSL_SPEC.md"
          download>
          下载
        </a>
        <a
          data-testid="external"
          href="https://example.com/other">
          外链
        </a>
      </div>,
    );

    const hasBar = () => Boolean(container.querySelector('.fixed.inset-x-0.top-0'));
    expect(hasBar()).toBe(false);

    fireEvent.click(container.querySelector('[data-testid="same-hash"]')!);
    fireEvent.click(container.querySelector('[data-testid="new-tab"]')!);
    fireEvent.click(container.querySelector('[data-testid="download"]')!);
    fireEvent.click(container.querySelector('[data-testid="external"]')!);
    fireEvent.click(container.querySelector('[data-testid="internal"]')!, { metaKey: true });
    expect(hasBar()).toBe(false);

    // 正常点击站内链接显示进度条
    fireEvent.click(container.querySelector('[data-testid="internal"]')!);
    expect(hasBar()).toBe(true);

    // 路由切换完成后收起
    usePathnameMock.mockReturnValue('/games');
    rerender(
      <div>
        <NavigationProgress />
        <a
          data-testid="internal"
          href="/pricing">
          定价
        </a>
      </div>,
    );
    expect(hasBar()).toBe(false);

    // 10s 超时兜底收起
    window.history.replaceState(null, '', '/games');
    fireEvent.click(container.querySelector('[data-testid="internal"]')!);
    expect(hasBar()).toBe(true);
    act(() => {
      vi.advanceTimersByTime(10_000);
    });
    expect(hasBar()).toBe(false);
  });
});

describe('getPlayShareUrl 与 formatToolContent 共享提取函数', () => {
  it('getPlayShareUrl 剥离 URL hash 与 query 参数', () => {
    window.history.replaceState(null, '', '/play/zhumadian-exorcist?from=list#settings');
    expect(getPlayShareUrl()).toBe(`${window.location.origin}/play/zhumadian-exorcist`);
  });

  it('formatToolContent 提取工具输出摘要并截断超长文本', () => {
    const fakeTranslator = ((key: string, values?: Record<string, unknown>) =>
      values ? `${key}:${JSON.stringify(values)}` : key) as unknown as Parameters<typeof formatToolContent>[1];

    expect(formatToolContent(JSON.stringify({ message: '已新增场景' }), fakeTranslator).summary).toBe('已新增场景');
    expect(formatToolContent(JSON.stringify({ error: '场景不存在' }), fakeTranslator).summary).toBe('场景不存在');
    expect(formatToolContent(JSON.stringify({ matches: [1, 2, 3] }), fakeTranslator).summary).toBe(
      'matchCount:{"count":3}',
    );
    expect(formatToolContent(JSON.stringify({ sceneId: 'cave' }), fakeTranslator).summary).toBe(
      'sceneLabel:{"id":"cave"}',
    );
    expect(formatToolContent(JSON.stringify({ ok: true }), fakeTranslator).summary).toBe('ok');
    expect(formatToolContent('A'.repeat(130), fakeTranslator).summary).toHaveLength(121);
  });
});
