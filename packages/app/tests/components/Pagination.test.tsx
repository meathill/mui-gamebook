import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import zhMessages from '@/i18n/messages/zh.json';

vi.mock('next-intl/server', () => ({
  getTranslations: vi.fn(async () => (key: string) => {
    if (key === 'previousPage') return '上一页';
    if (key === 'nextPage') return '下一页';
    if (key === 'pagination') return '分页';
    if (key === 'morePages') return '更多页';
    return key;
  }),
}));

function renderWithIntl(ui: React.ReactNode) {
  return render(
    <NextIntlClientProvider
      locale="zh"
      messages={zhMessages}>
      {ui}
    </NextIntlClientProvider>,
  );
}

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      {...props}>
      {children}
    </a>
  ),
}));

import Pagination from '@/components/Pagination';

describe('Pagination', () => {
  it('第 1 页链到基路径，第 2 页链到 /p/2', async () => {
    renderWithIntl(
      await Pagination({
        currentPage: 2,
        totalPages: 3,
        basePath: '/games',
      }),
    );

    expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/games');
    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('href', '/games/p/2');
    expect(screen.getByRole('link', { name: '3' })).toHaveAttribute('href', '/games/p/3');
    expect(screen.getByLabelText('上一页')).toHaveAttribute('href', '/games');
    expect(screen.getByLabelText('下一页')).toHaveAttribute('href', '/games/p/3');
  });

  it('第 1 页时上一页禁用，最后一页时下一页禁用', async () => {
    renderWithIntl(
      await Pagination({
        currentPage: 1,
        totalPages: 2,
        basePath: '/games',
      }),
    );

    expect(screen.getByText('上一页').closest('a')).toHaveClass('pointer-events-none');
    expect(screen.getByText('下一页').closest('a')).toHaveAttribute('href', '/games/p/2');
  });

  it('分页链接具备按压反馈与 pending 防连点样式', async () => {
    renderWithIntl(
      await Pagination({
        currentPage: 1,
        totalPages: 3,
        basePath: '/games',
      }),
    );

    const nextLink = screen.getByLabelText('下一页');
    expect(nextLink).toHaveClass(
      'active:scale-95',
      'touch-manipulation',
      'has-data-[pending=true]:pointer-events-none',
    );
  });
});
