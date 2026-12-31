import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { isMobileViewport, useIsMobile } from '@/hooks/useIsMobile';

describe('useIsMobile 响应式断点订阅', () => {
  let matches = false;
  const listeners = new Set<() => void>();
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    matches = false;
    listeners.clear();
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      addEventListener: (_event: string, listener: () => void) => {
        listeners.add(listener);
      },
      removeEventListener: (_event: string, listener: () => void) => {
        listeners.delete(listener);
      },
    }));
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it('随 matchMedia 状态变化同步更新并在卸载时移除监听', () => {
    expect(isMobileViewport()).toBe(false);
    const { result, unmount } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
    expect(listeners.size).toBe(1);

    act(() => {
      matches = true;
      for (const listener of listeners) listener();
    });
    expect(result.current).toBe(true);
    expect(isMobileViewport()).toBe(true);

    unmount();
    expect(listeners.size).toBe(0);
  });
});
