import type { PlayableGame } from '@roudanio/parser/src/types';
import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import TitleScreen, { getIntroCollapseMode } from '@/components/game-player/TitleScreen';
import messages from '../../src/i18n/messages/en.json';
import jaMessages from '../../src/i18n/messages/ja.json';
import zhMessages from '../../src/i18n/messages/zh.json';

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a
      href={href}
      {...props}>
      {children}
    </a>
  ),
}));

vi.mock('@/components/ShareButton', () => ({
  default: ({ title }: { title: string }) => <div data-testid="share-button">{title}</div>,
}));

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <NextIntlClientProvider
      messages={messages}
      locale="en">
      {ui}
    </NextIntlClientProvider>,
  );
}

const baseGame: PlayableGame = {
  slug: 'lost-city',
  title: '迷失之城',
} as PlayableGame;

describe('TitleScreen', () => {
  it('渲染游戏标题和默认描述（无 description/backgroundStory 时）', () => {
    renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { name: '迷失之城' })).toBeInTheDocument();
    expect(screen.getByText('An interactive adventure awaits you.')).toBeInTheDocument();
  });

  it('有 description 时优先于默认文案', () => {
    renderWithProviders(
      <TitleScreen
        game={{ ...baseGame, description: '一场惊险的冒险' }}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByText('一场惊险的冒险')).toBeInTheDocument();
    expect(screen.queryByText('An interactive adventure awaits you.')).not.toBeInTheDocument();
  });

  it('有 backgroundStory 时渲染 markdown 背景故事，优先于 description', () => {
    renderWithProviders(
      <TitleScreen
        game={{ ...baseGame, description: '简介', backgroundStory: '很久以前...' }}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByText('很久以前...')).toBeInTheDocument();
    expect(screen.queryByText('简介')).not.toBeInTheDocument();
  });

  it('背景故事里的一级标题降成 h2，页面只保留书名这一个 h1', () => {
    const { rerender } = renderWithProviders(
      <TitleScreen
        game={{ ...baseGame, backgroundStory: '# 序章：来自东方的信笺\n\n雾气笼罩。' }}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: '迷失之城' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '序章：来自东方的信笺' })).toBeInTheDocument();

    rerender(
      <NextIntlClientProvider
        messages={messages}
        locale="en">
        <TitleScreen
          game={{ ...baseGame, title_layout: 'fullscreen', backgroundStory: '# 序章：来自东方的信笺' }}
          hasSave={false}
          onStart={vi.fn()}
          onRestart={vi.fn()}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 2, name: '序章：来自东方的信笺' })).toBeInTheDocument();
  });

  it('渲染 tags 列表', () => {
    renderWithProviders(
      <TitleScreen
        game={{ ...baseGame, tags: ['悬疑', '冒险'] }}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByText('悬疑')).toBeInTheDocument();
    expect(screen.getByText('冒险')).toBeInTheDocument();
  });

  it('没有 cover_image 时显示标题占位背景', () => {
    renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getAllByText('迷失之城').length).toBeGreaterThan(1);
  });

  it('点击"开始冒险"按钮调用 onStart', () => {
    const onStart = vi.fn();
    renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={false}
        onStart={onStart}
        onRestart={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByText('Start Adventure'));

    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('无存档时只有"开始冒险"，不渲染"重新开始"', () => {
    renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByText('Start Adventure')).toBeInTheDocument();
    expect(screen.queryByText('Start Over')).not.toBeInTheDocument();
  });

  it('有存档时主按钮变"继续冒险"，并额外提供"重新开始"', () => {
    const onStart = vi.fn();
    const onRestart = vi.fn();
    renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={true}
        onStart={onStart}
        onRestart={onRestart}
      />,
    );

    expect(screen.queryByText('Start Adventure')).not.toBeInTheDocument();

    fireEvent.click(screen.getByText('Continue'));
    expect(onStart).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Start Over'));
    expect(onRestart).toHaveBeenCalledTimes(1);
  });

  it('"返回游戏库"链接指向 /games', () => {
    renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByText('Back to Library').closest('a')).toHaveAttribute('href', '/games');
  });

  it('title_layout=fullscreen 时渲染全屏毛玻璃版式（传统白卡标记缺席）', () => {
    const { container } = renderWithProviders(
      <TitleScreen
        game={{ ...baseGame, title_layout: 'fullscreen', tags: ['悬疑'] }}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { name: '迷失之城' })).toBeInTheDocument();
    expect(screen.getByText('悬疑')).toBeInTheDocument();
    expect(screen.getByText('Start Adventure')).toBeInTheDocument();
    // 毛玻璃卡：白字 + backdrop-blur + 白色半透明边框
    expect(container.querySelector('.backdrop-blur-xl')).toBeInTheDocument();
  });

  it('传入 authorName/updatedAt 时渲染作者行（全屏与传统版皆可）', () => {
    const { rerender } = renderWithProviders(
      <TitleScreen
        game={{ ...baseGame, title_layout: 'fullscreen' }}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
        authorName="作者甲"
        updatedAt="2026-09-01T00:00:00.000Z"
      />,
    );
    expect(screen.getByText(/作者甲/)).toBeInTheDocument();

    rerender(
      <NextIntlClientProvider
        messages={messages}
        locale="en">
        <TitleScreen
          game={baseGame}
          hasSave={false}
          onStart={vi.fn()}
          onRestart={vi.fn()}
          authorName="作者甲"
        />
      </NextIntlClientProvider>,
    );
    expect(screen.getByText(/作者甲/)).toBeInTheDocument();
  });

  it('无作者信息时不渲染署名', () => {
    renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.queryByText(/作者/)).not.toBeInTheDocument();
  });

  it('无存档首访显示三语免登录互动提示，有存档切换为重新开始按钮', () => {
    const { rerender } = renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );
    expect(screen.getByText('No sign-in needed · Your choices shape the story')).toBeInTheDocument();

    rerender(
      <NextIntlClientProvider
        messages={zhMessages}
        locale="zh">
        <TitleScreen
          game={baseGame}
          hasSave={false}
          onStart={vi.fn()}
          onRestart={vi.fn()}
        />
      </NextIntlClientProvider>,
    );
    expect(screen.getByText('免登录，点击即可体验多分支剧情')).toBeInTheDocument();

    rerender(
      <NextIntlClientProvider
        messages={jaMessages}
        locale="ja">
        <TitleScreen
          game={baseGame}
          hasSave={false}
          onStart={vi.fn()}
          onRestart={vi.fn()}
        />
      </NextIntlClientProvider>,
    );
    expect(screen.getByText('ログイン不要・選択で物語が変わります')).toBeInTheDocument();

    rerender(
      <NextIntlClientProvider
        messages={zhMessages}
        locale="zh">
        <TitleScreen
          game={baseGame}
          hasSave={true}
          onStart={vi.fn()}
          onRestart={vi.fn()}
        />
      </NextIntlClientProvider>,
    );
    expect(screen.queryByText('免登录，点击即可体验多分支剧情')).not.toBeInTheDocument();
    expect(screen.getByText('重新开始')).toBeInTheDocument();
  });

  it('getIntroCollapseMode 按行数区分不折叠、仅移动端折叠与双端折叠', () => {
    expect(getIntroCollapseMode('一个普通凡人踏上修仙之路的冒险故事。')).toBe('none');
    expect(getIntroCollapseMode('甲'.repeat(95))).toBe('mobile-only');
    expect(getIntroCollapseMode('# 序\n\n第一段\n\n第二段\n\n第三段\n\n第四段')).toBe('always');
  });

  it('经典布局长背景故事默认折叠保留完整 DOM，并支持展开与收起 (#33)', () => {
    const longBackground = [
      '# 序',
      '混沌初开，天地有灵。凡人若得一丝灵气入体，便可踏上修仙之路，与天争命。',
      '境界九重：凡人、练气、筑基、金丹、元婴、化神、渡劫、飞升。',
      '你生于青芜山下的小村，十六年来只知道砍柴、挑水、看云。',
      '今日，你终于站在了青云宗的山门前。末尾隐藏段落依然保留在SSR节点中。',
    ].join('\n\n');

    const { container } = renderWithProviders(
      <TitleScreen
        game={{ ...baseGame, backgroundStory: longBackground }}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    // 折叠状态下完整文本依然在 DOM 中，不影响搜索引擎索引
    expect(screen.getByText(/末尾隐藏段落依然保留在SSR节点中/)).toBeInTheDocument();
    expect(container.querySelector('.max-h-28')).toBeInTheDocument();

    const toggleBtn = screen.getByRole('button', { name: /Read more/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleBtn);
    expect(container.querySelector('.max-h-28')).not.toBeInTheDocument();
    const collapseBtn = screen.getByRole('button', { name: /Show less/i });
    expect(collapseBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(collapseBtn);
    expect(container.querySelector('.max-h-28')).toBeInTheDocument();
  });

  it('经典布局传入作者与更新时间时同步露出玩法入口并按当前语言格式化日期', () => {
    renderWithProviders(
      <TitleScreen
        game={baseGame}
        hasSave={false}
        onStart={vi.fn()}
        onRestart={vi.fn()}
        authorName="AuthorA"
        updatedAt="2026-10-19T00:00:00.000Z"
      />,
    );

    expect(screen.getByText('How do interactive novels work?').closest('a')).toHaveAttribute('href', '/how-to-play');
    expect(screen.getByText(/Updated October 1[89], 2026/)).toBeInTheDocument();
  });
});

it.each(['classic', 'fullscreen'] as const)('%s 标题保留一处署名和一张名片，放在开始按钮后', (title_layout) => {
  const author = { name: '林野', count: 2, code: 'abc123', bio: '我写怪谈', avatar: null, links: [] };
  const game = { ...baseGame, title_layout, author };
  renderWithProviders(
    <TitleScreen
      game={game}
      hasSave={false}
      onStart={vi.fn()}
      onRestart={vi.fn()}
    />,
  );
  expect(screen.getByRole('link', { name: 'By 林野' })).toHaveAttribute('href', '/authors/abc123');
  const card = screen.getByRole('complementary', { name: 'About the author' });
  expect(card).toHaveTextContent('我写怪谈');
  expect(
    screen.getByRole('button', { name: 'Start Adventure' }).compareDocumentPosition(card) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});

it('背景介绍中的站外链接也阻止搜索权重传递和窗口访问', () => {
  renderWithProviders(
    <TitleScreen
      game={{ ...baseGame, backgroundStory: '[个人网站](https://example.org)' }}
      hasSave={false}
      onStart={vi.fn()}
      onRestart={vi.fn()}
    />,
  );
  expect(screen.getByRole('link', { name: '个人网站' })).toHaveAttribute('rel', 'nofollow noopener');
});
