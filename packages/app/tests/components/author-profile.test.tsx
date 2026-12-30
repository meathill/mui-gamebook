import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import { AuthorCard, AuthorHeading } from '@/components/author/author-profile';
import messages from '@/i18n/messages/zh.json';

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a>,
}));
const author = {
  name: '林野',
  code: '0123456789ab',
  bio: '我写怪谈',
  count: 2,
  avatar: 'https://example.org/a.png',
  links: ['https://example.org/about', 'javascript:alert(1)'],
};
describe('站内作者与站外链接', () => {
  it.each([AuthorHeading, AuthorCard])('只展示安全的外链及真实域名，头像失效时显示默认头像', (Component) => {
    const { container } = render(
      <NextIntlClientProvider
        locale="zh"
        messages={messages}>
        <Component author={author} />
      </NextIntlClientProvider>,
    );
    const link = screen.getByRole('link', { name: /example.org/ });
    expect(link).toHaveAttribute('rel', 'nofollow noopener');
    expect(link).toHaveAttribute('target', '_blank');
    expect(container.querySelectorAll('[target="_blank"]')).toHaveLength(1);
    fireEvent.error(container.querySelector('img')!);
    expect(container.querySelector('img')).toBeNull();
  });
  it('精简名片仍能访问作品集，纯草稿预览不链接到未开放的主页', () => {
    function card(count: number) {
      return (
        <NextIntlClientProvider
          locale="zh"
          messages={messages}>
          <AuthorCard author={{ ...author, count, name: '', bio: '', links: [] }} />
        </NextIntlClientProvider>
      );
    }
    const { rerender } = render(card(1));
    expect(screen.getByText('匿名作者')).toBeVisible();
    expect(screen.getByRole('link', { name: /1 部作品/ })).toHaveAttribute('href', '/authors/0123456789ab');
    rerender(card(0));
    expect(screen.queryByRole('link')).toBeNull();
  });
});
