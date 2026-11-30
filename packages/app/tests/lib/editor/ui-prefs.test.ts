import { describe, expect, it } from 'vitest';
import { DEFAULT_UI_PREFS, resolveUiPrefs } from '@/lib/editor/store';

describe('resolveUiPrefs', () => {
  it('小屏强制关闭两个面板，忽略已保存的偏好', () => {
    const stored = JSON.stringify({ chatOpen: true, leftSidebarOpen: true });

    expect(resolveUiPrefs(stored, true)).toEqual({ chatOpen: false, leftSidebarOpen: false });
  });

  it('桌面端沿用本地保存的面板偏好', () => {
    const stored = JSON.stringify({ chatOpen: false, leftSidebarOpen: true });

    expect(resolveUiPrefs(stored, false)).toEqual({ chatOpen: false, leftSidebarOpen: true });
  });

  it('没有保存过偏好时使用默认值', () => {
    expect(resolveUiPrefs(null, false)).toEqual(DEFAULT_UI_PREFS);
  });

  it('坏 JSON 回退默认值', () => {
    expect(resolveUiPrefs('{oops', false)).toEqual(DEFAULT_UI_PREFS);
  });

  it('缺字段时逐项回退默认值', () => {
    expect(resolveUiPrefs(JSON.stringify({ chatOpen: false }), false)).toEqual({
      chatOpen: false,
      leftSidebarOpen: DEFAULT_UI_PREFS.leftSidebarOpen,
    });
  });
});
