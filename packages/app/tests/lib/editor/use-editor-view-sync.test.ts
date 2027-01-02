import { act, renderHook } from '@testing-library/react';
import type { Edge, Node } from '@xyflow/react';
import { parse } from '@roudanio/parser';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import type { Tab } from '@/components/editor/EditorToolbar';
import { gameToFlow } from '@/lib/editor/transformers';
import { useEditorViewSync } from '@/lib/editor/use-editor-view-sync';

const SAMPLE_DSL = `---
title: 测试作品
state:
  score: 0
---

# start

开场正文

* [继续] -> ending

# ending

结局正文
`;

describe('useEditorViewSync 编辑器多视图同步', () => {
  it('初始化加载画布、在 story 模式下保持原样文本并在切换 flowchart 时同步画布', () => {
    const parsed = parse(SAMPLE_DSL);
    if (!parsed.success) throw new Error('样例解析失败');
    const initialFlow = gameToFlow(parsed.data);
    const setViewMode = vi.fn();
    const scanPending = vi.fn();

    const { result } = renderHook(() => {
      const [activeTab, setActiveTab] = useState<Tab>('story');
      const [nodes, setNodes] = useState<Node[]>([]);
      const [edges, setEdges] = useState<Edge[]>([]);
      const [originalGame, setOriginalGame] = useState<typeof parsed.data | null>(parsed.data);
      const [textContent, setTextContent] = useState(SAMPLE_DSL);

      const sync = useEditorViewSync({
        activeTab,
        setViewMode,
        nodes,
        edges,
        setNodes,
        setEdges,
        originalGame,
        setOriginalGame,
        textContent,
        setTextContent,
        initialFlow,
        scanAndRegisterPendingOperations: scanPending,
      });

      return { activeTab, setActiveTab, nodes, edges, originalGame, textContent, ...sync };
    });

    expect(result.current.nodes.length).toBe(2);
    expect(result.current.currentDsl).toBe(SAMPLE_DSL);
    expect(scanPending).toHaveBeenCalled();

    // story 模式下侧栏改变量应回写 frontmatter
    act(() => {
      result.current.handleSidebarChange((game) => ({
        ...game,
        initialState: { ...game.initialState, hp: 10 },
      }));
    });
    expect(result.current.textContent).toContain('hp: 10');

    // 设置页也要使用最新剧本，不能从上次打开的画布恢复旧正文。
    act(() => {
      result.current.handleStoryChange(result.current.textContent.replace('开场正文', '修改后的开场'));
      result.current.setActiveTab('settings');
    });
    expect(result.current.currentDsl).toBe(result.current.textContent);
    expect(result.current.currentDsl).toContain('修改后的开场');

    // 切换到 flowchart 应按最新文本重建画布并切到 visual 模式
    act(() => {
      result.current.setActiveTab('flowchart');
    });
    expect(setViewMode).toHaveBeenCalledWith('visual');
  });
});
