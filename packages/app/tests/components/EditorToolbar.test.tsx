import { fireEvent, render as rtlRender, screen } from '@testing-library/react';
import { StudioIntlProvider } from '../helpers/studio-intl';

function render(ui: Parameters<typeof rtlRender>[0], options?: Parameters<typeof rtlRender>[1]) {
  const InnerWrapper = options?.wrapper;
  function Wrapper({ children }: { children: Parameters<typeof StudioIntlProvider>[0]['children'] }) {
    return <StudioIntlProvider>{InnerWrapper ? <InnerWrapper>{children}</InnerWrapper> : children}</StudioIntlProvider>;
  }
  return rtlRender(ui, { ...options, wrapper: Wrapper });
}
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a>,
}));

import EditorToolbar from '@/components/editor/EditorToolbar';
import { useEditorStore } from '@/lib/editor/store';

const baseProps = {
  slug: 'my-game',
  saving: false,
  onAddScene: vi.fn(),
  onLayout: vi.fn(),
  onSave: vi.fn(),
  leftSidebarOpen: true,
  onToggleLeftSidebar: vi.fn(),
};

describe('EditorToolbar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useEditorStore.setState({ activeTab: 'story', chatOpen: false });
  });

  it.each(['settings', 'story'] as const)('%s 可随时打开教程，并保留当前页面', (activeTab) => {
    useEditorStore.setState({ activeTab });
    render(<EditorToolbar {...baseProps} />);
    fireEvent.click(screen.getByRole('button', { name: '新手教程' }));
    const guide = screen.getByRole('dialog');
    for (const text of ['start', '添加到场景', '跳转到场景', '林中小屋', '河边', '设置', '预览'])
      expect(guide).toHaveTextContent(text);
    fireEvent.click(screen.getByRole('button', { name: '返回编辑器' }));
    expect(useEditorStore.getState().activeTab).toBe(activeTab);
    expect(baseProps.onSave).not.toHaveBeenCalled();
  });

  it.each([
    ['en', 'Quick guide', 'Start Over'],
    ['ja', '入門ガイド', '最初からやり直す'],
  ] as const)('教程使用 %s 的按钮名称', (locale, label, restart) => {
    rtlRender(
      <StudioIntlProvider locale={locale}>
        <EditorToolbar {...baseProps} />
      </StudioIntlProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(screen.getByRole('dialog')).toHaveTextContent(restart);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  });

  it('显示游戏标题', () => {
    render(
      <EditorToolbar
        {...baseProps}
        title="我的游戏"
      />,
    );

    expect(screen.getByText('我的游戏')).toBeInTheDocument();
  });

  it('点击 tab 按钮调用 store 的 setActiveTab', () => {
    render(<EditorToolbar {...baseProps} />);

    // radix Tabs 的激活发生在 trigger 的 focus 上（真实浏览器点击会先聚焦）
    fireEvent.focus(screen.getByRole('tab', { name: /流程图/ }));

    expect(useEditorStore.getState().activeTab).toBe('flowchart');
  });

  it('flowchart tab 下显示新增场景和自动布局按钮，story tab 下不显示', () => {
    useEditorStore.setState({ activeTab: 'flowchart' });
    const { rerender } = render(<EditorToolbar {...baseProps} />);
    expect(screen.getByTitle('添加场景')).toBeInTheDocument();
    expect(screen.getByTitle('自动布局')).toBeInTheDocument();

    useEditorStore.setState({ activeTab: 'story' });
    rerender(<EditorToolbar {...baseProps} />);
    expect(screen.queryByTitle('添加场景')).not.toBeInTheDocument();
  });

  it('点击新增场景/自动布局按钮调用对应回调', () => {
    useEditorStore.setState({ activeTab: 'flowchart' });
    const onAddScene = vi.fn();
    const onLayout = vi.fn();
    render(
      <EditorToolbar
        {...baseProps}
        onAddScene={onAddScene}
        onLayout={onLayout}
      />,
    );

    fireEvent.click(screen.getByTitle('添加场景'));
    fireEvent.click(screen.getByTitle('自动布局'));

    expect(onAddScene).toHaveBeenCalledTimes(1);
    expect(onLayout).toHaveBeenCalledTimes(1);
  });

  it('settings tab 下不显示左侧栏切换和 AI 助手按钮', () => {
    useEditorStore.setState({ activeTab: 'settings' });
    render(<EditorToolbar {...baseProps} />);

    expect(screen.queryByTitle('变量/角色面板')).not.toBeInTheDocument();
    expect(screen.queryByTitle('AI 助手')).not.toBeInTheDocument();
  });

  it('点击 AI 助手按钮调用 store 的 toggleChatOpen', () => {
    render(<EditorToolbar {...baseProps} />);

    fireEvent.click(screen.getByTitle('AI 助手'));

    expect(useEditorStore.getState().chatOpen).toBe(true);
  });

  it('保存中时保存按钮禁用且文案变化，不显示保存状态文字', () => {
    render(
      <EditorToolbar
        {...baseProps}
        saving
      />,
    );

    expect(screen.getByText('保存中...').closest('button')).toBeDisabled();
    expect(screen.queryByText('已保存')).not.toBeInTheDocument();
  });

  it('未保存/已保存状态正确显示文案', () => {
    const { rerender } = render(
      <EditorToolbar
        {...baseProps}
        saveStatus="unsaved"
      />,
    );
    expect(screen.getByText('未保存')).toBeInTheDocument();

    rerender(
      <EditorToolbar
        {...baseProps}
        saveStatus="saved"
      />,
    );
    expect(screen.getByText('已保存')).toBeInTheDocument();
  });

  it('点击保存按钮调用 onSave', () => {
    const onSave = vi.fn();
    render(
      <EditorToolbar
        {...baseProps}
        onSave={onSave}
      />,
    );

    fireEvent.click(screen.getByText('保存'));

    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it('预览链接指向 /preview 路由（未发布/被封禁作品作者也能打开）', () => {
    render(
      <EditorToolbar
        {...baseProps}
        previewUrl="https://muistory.com"
        slug="my-game"
      />,
    );

    expect(screen.getByTitle('预览').closest('a')).toHaveAttribute('href', 'https://muistory.com/preview/my-game');
  });
});
