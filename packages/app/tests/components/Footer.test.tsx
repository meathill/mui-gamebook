import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import enMessages from '../../src/i18n/messages/en.json';
import jaMessages from '../../src/i18n/messages/ja.json';
import zhMessages from '../../src/i18n/messages/zh.json';

const route = vi.fn(() => '/games');
const intlReplaceMock = vi.fn();
const nextRefreshMock = vi.fn();

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      {...props}>
      {children}
    </a>
  ),
  usePathname: () => route(),
  useRouter: () => ({ replace: intlReplaceMock }),
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: nextRefreshMock }),
}));

import Footer from '@/components/Footer';

describe('Footer', () => {
  function renderFooter(locale: 'zh' | 'en' | 'ja' = 'zh') {
    const messages = locale === 'zh' ? zhMessages : locale === 'ja' ? jaMessages : enMessages;
    return render(
      <NextIntlClientProvider
        locale={locale}
        messages={messages}>
        <Footer />
      </NextIntlClientProvider>,
    );
  }

  it.each([
    '/authors/0123456789ab',
    '/play/book',
    '/preview/-3462',
  ])('%s 的页脚站外链接包含 nofollow 和 noopener', (path) => {
    route.mockReturnValueOnce(path);
    const { container } = renderFooter();
    for (const link of container.querySelectorAll('a[href^="https:"]')) {
      expect(link.getAttribute('rel')?.split(' ')).toEqual(expect.arrayContaining(['nofollow', 'noopener']));
    }
  });

  it('渲染品牌 + 三个分组列', () => {
    renderFooter();

    expect(screen.getByText('姆伊游戏书')).toBeInTheDocument();
    expect(screen.getByText('读故事')).toBeInTheDocument();
    expect(screen.getByText('开始创作')).toBeInTheDocument();
    expect(screen.getByText('支持')).toBeInTheDocument();
  });

  it('分组链接指向正确地址', () => {
    const { container } = renderFooter();

    const links: Record<string, string> = {
      互动小说: '/interactive-fiction',
      玩法指南: '/how-to-play',
      制作互动小说: '/create',
      'AI 技能': '/skills',
      开源部署: '/open',
      联系我们: '/contact',
      隐私政策: '/privacy',
      服务条款: '/terms',
    };
    for (const [text, href] of Object.entries(links)) {
      expect(screen.getByText(text).closest('a')).toHaveAttribute('href', href);
    }
    expect(container.querySelector('footer .grid')).toBeInTheDocument();
  });

  it('日文版与英文版显示 MuiStory 品牌名', () => {
    const { unmount } = renderFooter('ja');
    expect(screen.getByText('MuiStory')).toBeInTheDocument();
    expect(screen.getByText('物語を読む')).toBeInTheDocument();
    expect(screen.getByText('日本語')).toBeInTheDocument();
    unmount();

    renderFooter('en');
    expect(screen.getByText('MuiStory')).toBeInTheDocument();
    expect(screen.getByText('English')).toBeInTheDocument();
  });

  it.each([
    ['zh', '保留所有权利。'],
    ['en', 'All rights reserved.'],
    ['ja', 'All rights reserved.'],
  ] as const)('%s 版权展示公司名称、当前年份和官网链接', (locale, rights) => {
    renderFooter(locale);

    const companyLink = screen.getByRole('link', { name: 'Meathill LLC' });
    expect(companyLink.parentElement).toHaveTextContent(`© ${new Date().getFullYear()} Meathill LLC`);
    expect(companyLink.parentElement).toHaveTextContent(rights);
    expect(companyLink).toHaveAttribute('href', 'https://meathill.com');
    expect(companyLink).toHaveAttribute('target', '_blank');
    expect(companyLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
