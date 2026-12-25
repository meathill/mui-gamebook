import { fireEvent, render as rtlRender, screen } from '@testing-library/react';
import { StudioIntlProvider } from '../helpers/studio-intl';

function render(ui: Parameters<typeof rtlRender>[0], options?: Parameters<typeof rtlRender>[1]) {
  const InnerWrapper = options?.wrapper;
  function Wrapper({ children }: { children: Parameters<typeof StudioIntlProvider>[0]['children'] }) {
    return <StudioIntlProvider>{InnerWrapper ? <InnerWrapper>{children}</InnerWrapper> : children}</StudioIntlProvider>;
  }
  return rtlRender(ui, { ...options, wrapper: Wrapper });
}
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/components/editor/sidebar', () => ({
  SidebarOutline: (props: { sceneIds: string[] }) => <div data-testid="outline">大纲：{props.sceneIds.join(',')}</div>,
  SidebarVariables: () => <div data-testid="variables">变量面板</div>,
  SidebarCharacters: () => <div data-testid="characters">角色面板</div>,
}));

import EditorLeftSidebar from '@/components/editor/EditorLeftSidebar';

const game = {
  slug: 'g',
  title: 'T',
  tags: [],
  published: false,
  initialState: { gold: 100 },
  ai: { style: {}, characters: { hero: { name: '英雄' } } },
  scenes: {},
} as never;

describe('EditorLeftSidebar', () => {
  it('默认显示大纲面板', () => {
    render(
      <EditorLeftSidebar
        game={game}
        gameId="g1"
        onGameChange={vi.fn()}
        sceneIds={['start']}
      />,
    );

    expect(screen.getByTestId('outline')).toHaveTextContent('大纲：start');
    expect(screen.queryByTestId('variables')).not.toBeInTheDocument();
  });

  it('点击变量 tab 切换到变量面板', () => {
    render(
      <EditorLeftSidebar
        game={game}
        gameId="g1"
        onGameChange={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByText('变量'));

    expect(screen.getByTestId('variables')).toBeInTheDocument();
    expect(screen.queryByTestId('outline')).not.toBeInTheDocument();
  });

  it('点击角色 tab 切换到角色面板', () => {
    render(
      <EditorLeftSidebar
        game={game}
        gameId="g1"
        onGameChange={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByText('角色'));

    expect(screen.getByTestId('characters')).toBeInTheDocument();
  });

  it('切回大纲 tab', () => {
    render(
      <EditorLeftSidebar
        game={game}
        gameId="g1"
        onGameChange={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByText('角色'));

    fireEvent.click(screen.getByText('大纲'));

    expect(screen.getByTestId('outline')).toBeInTheDocument();
  });

  it('移动端抽屉：点击关闭按钮触发 onClose', () => {
    const onClose = vi.fn();
    render(
      <EditorLeftSidebar
        game={game}
        gameId="g1"
        onGameChange={vi.fn()}
        onClose={onClose}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '关闭侧栏' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
