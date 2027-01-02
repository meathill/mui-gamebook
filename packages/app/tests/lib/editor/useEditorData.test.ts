import { useState } from 'react';
import type { Node, Edge } from '@xyflow/react';
import { useEditorScript } from '@/lib/editor/use-editor-script';
import { useEditorStore } from '@/lib/editor/store';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { parse } from '@roudanio/parser';
import { useEditorData } from '@/lib/editor/useEditorData';
import { StudioIntlProvider } from '../../helpers/studio-intl';

const dialog = vi.hoisted(() => ({ confirm: vi.fn(), success: vi.fn(), error: vi.fn() }));
vi.mock('@/components/Dialog', () => ({ useDialog: () => dialog }));
vi.mock('@/hooks/useAutoSave', () => ({ loadDraft: () => null, clearDraft: vi.fn(), useAutoSave: () => vi.fn() }));
vi.mock('@mui-gamebook/site-common/utils', () => ({ trackPublishStory: vi.fn() }));
const SOURCE =
  '---\ntitle: 保存测试\nstate:\n  health:\n    value: 1\n    trigger:\n      condition: "<= 0"\n      scene: end\n---\n\n# start\n\n```yaml\nimage:\n  prompt: 图\n  custom: keep\n```\n\n* [继续] -> end (timer: 10)\n\n# end\n\n结束';
beforeEach(() => {
  vi.clearAllMocks();
  const parsed = parse(SOURCE);
  if (!parsed.success) throw new Error(parsed.error);
  vi.stubGlobal(
    'fetch',
    vi.fn(async (_url: string, init?: RequestInit) => ({
      ok: true,
      json: async () =>
        init?.method === 'PUT'
          ? { slug: 'test' }
          : { ...parsed.data, content: SOURCE, slug: 'test', updatedAt: Date.now() / 1000 },
    })),
  );
});

describe('文本保存与快速表单兼容', () => {
  it.each(['story', 'flowchart'] as const)('修改配置后切到 %s 保存，标题、播放模式和正文均保留', async (activeTab) => {
    useEditorStore.setState({ activeTab: 'settings' });
    const { result } = renderHook(
      () => {
        const [nodes, setNodes] = useState<Node[]>([]);
        const [edges, setEdges] = useState<Edge[]>([]);
        return useEditorScript({ id: 'test', nodes, edges, setNodes, setEdges });
      },
      { wrapper: StudioIntlProvider },
    );
    await waitFor(() => expect(result.current.loading).toBe(false));
    act(() =>
      result.current.updateSettings({ ...result.current.originalGame!, title: '森林入口', display_mode: 'immersive' }),
    );
    act(() => useEditorStore.setState({ activeTab }));
    const content = result.current.textContent;
    expect(content).toContain('title: 森林入口');
    expect(content).toContain('display_mode: immersive');
    if (activeTab === 'story')
      expect(content.slice(content.indexOf('# start'))).toEqual(SOURCE.slice(SOURCE.indexOf('# start')));
    expect(content).toContain('[继续] -> end');
    await act(async () => result.current.handleSave());
    const call = vi.mocked(fetch).mock.calls.find(([, init]) => init?.method === 'PUT')!;
    expect(JSON.parse(String(call[1]?.body)).content).toBe(content);
  });

  it('切换到发布状态后等待手动保存，自动保存不能公开草稿', async () => {
    const { result } = renderHook(() => useEditorData({ id: 'test', setNodes: vi.fn() }), {
      wrapper: StudioIntlProvider,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));
    act(() => result.current.updateSettings({ ...result.current.originalGame!, published: true }));
    expect(await result.current.cloudSave(result.current.textContent, 'test')).toBe(false);
    expect(vi.mocked(fetch).mock.calls.some(([, init]) => init?.method === 'PUT')).toBe(false);
  });

  it('手动保存沿用最新文本，保留扩展字段和改名后的触发器', async () => {
    const setNodes = vi.fn();
    const { result } = renderHook(() => useEditorData({ id: 'test', setNodes }), { wrapper: StudioIntlProvider });
    await waitFor(() => expect(result.current.loading).toBe(false));
    const latest = SOURCE.replaceAll('end', '终点').replace('[继续]', '[继续阅读]');
    act(() => result.current.setTextContent(latest));
    await act(async () => result.current.handleSave([], [], 'text'));
    const call = vi.mocked(fetch).mock.calls.find(([, init]) => init?.method === 'PUT')!;
    expect(JSON.parse(call[1]!.body as string).content).toBe(latest);
    expect(dialog.success).toHaveBeenCalled();
  });
});
