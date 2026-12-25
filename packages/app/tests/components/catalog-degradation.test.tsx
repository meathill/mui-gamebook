import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getCloudflareContext } from '@opennextjs/cloudflare';

vi.mock('@opennextjs/cloudflare', () => ({
  getCloudflareContext: vi.fn(),
}));

vi.mock('@/lib/blog', () => ({
  getPublishedPosts: vi.fn().mockResolvedValue({ docs: [] }),
  getCategoryLabel: vi.fn().mockReturnValue('分类'),
}));

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      {...props}>
      {children}
    </a>
  ),
}));

vi.mock('next-intl/server', () => ({
  getTranslations: vi.fn().mockResolvedValue((key: string) => key),
  getLocale: vi.fn().mockResolvedValue('zh'),
}));

vi.mock('@mui-gamebook/site-common/utils', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@mui-gamebook/site-common/utils')>()),
  getPublicSiteUrl: vi.fn().mockReturnValue('https://muistory.com'),
}));

import { GamesCatalog } from '@/app/[locale]/games/games-catalog';
import { BlogCatalog } from '@/app/[locale]/blog/blog-catalog';

describe('目录页数据层故障降级', () => {
  const mockDB = { prepare: vi.fn() };

  beforeEach(() => {
    vi.clearAllMocks();
    (getCloudflareContext as ReturnType<typeof vi.fn>).mockReturnValue({
      env: { DB: mockDB },
    });
    mockDB.prepare.mockImplementation(() => {
      throw new Error('D1 unavailable');
    });
  });

  it('D1 故障时 /games 渲染空态而非抛错', async () => {
    const ui = await GamesCatalog({ locale: 'zh', page: 1 });
    render(ui);

    expect(screen.getByText('noGames')).toBeTruthy();
  });

  it('CMS 无数据时 /blog 渲染空列表而非抛错', async () => {
    const ui = await BlogCatalog({ locale: 'zh', page: 1 });
    render(ui);

    expect(screen.getByText('blog.title')).toBeTruthy();
  });
});
