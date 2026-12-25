import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DialogProvider } from '@/components/Dialog';
import { StudioIntlProvider } from '../helpers/studio-intl';
import DashboardPage from '@/app/(studio)/(my)/my/dashboard/page';
import GamesPage from '@/app/(studio)/(my)/my/games/page';
import SubscriptionCard from '@/components/my/SubscriptionCard';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    <img
      src={src}
      alt={alt}
    />
  ),
}));

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <StudioIntlProvider>
      <QueryClientProvider client={queryClient}>
        <DialogProvider>{ui}</DialogProvider>
      </QueryClientProvider>
    </StudioIntlProvider>,
  );
}

describe('Dashboard 与 /my/games 卡片交互区分', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('SubscriptionCard 采用无阴影只读状态面板，内部按钮与进度条保持完整语义', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        planCode: 'basic',
        isSubscribed: true,
        isUnlimited: false,
        periodStart: '2026-12-01T00:00:00Z',
        periodEnd: '2027-01-01T00:00:00Z',
        periodUsage: 250000,
        periodLimit: 1000000,
        cancelAtPeriodEnd: false,
        subscriptionStatus: 'active',
      }),
    } as Response);

    const { container } = renderWithQuery(<SubscriptionCard />);

    await waitFor(() => {
      expect(screen.getByText('Pro')).toBeInTheDocument();
    });

    const section = container.querySelector('section');
    expect(section).not.toBeNull();
    expect(section).toHaveClass('border', 'bg-stone-100/70');
    expect(section?.className).not.toMatch(/\bshadow/);

    expect(screen.getByRole('link', { name: '订阅账单' })).toHaveAttribute('href', '/my/billing');
    const progress = screen.getByRole('progressbar', { name: '本周期算力' });
    expect(progress).toHaveAttribute('aria-valuenow', '250000');
    expect(progress).toHaveAttribute('aria-valuemax', '1000000');
  });

  it('DashboardPage 的入口卡片带有阴影、边框悬停与右箭头视觉区分', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        planCode: 'free',
        isSubscribed: false,
        isUnlimited: false,
        periodStart: null,
        periodEnd: null,
        periodUsage: 0,
        periodLimit: null,
        cancelAtPeriodEnd: false,
        subscriptionStatus: null,
      }),
    } as Response);

    renderWithQuery(<DashboardPage />);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: '查看套餐 →' })).toHaveAttribute('href', '/pricing');
    });

    const myGamesLink = screen.getByRole('link', { name: /我的游戏/ });
    const createLink = screen.getByRole('link', { name: /创建游戏/ });
    expect(myGamesLink).toHaveAttribute('href', '/my/games');
    expect(myGamesLink).toHaveClass('shadow-sm', 'hover:shadow-md', 'active:scale-[0.99]');
    expect(createLink).toHaveAttribute('href', '/create');
    expect(createLink).toHaveClass('shadow-sm', 'hover:shadow-md', 'active:scale-[0.99]');
  });

  it('/my/games 作品卡片标题作为 stretched-link 进入编辑器，右上角操作按钮独立可点', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => [
        {
          id: '42',
          slug: 'lost-city',
          title: '迷失之城',
          coverImage: 'https://i.muistory.com/covers/lost.webp',
          published: true,
          updatedAt: '2026-12-10T00:00:00Z',
        },
      ],
    } as Response);

    renderWithQuery(<GamesPage />);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: '迷失之城' })).toBeInTheDocument();
    });

    const cardTitleLink = screen.getByRole('link', { name: '迷失之城' });
    expect(cardTitleLink).toHaveAttribute('href', '/my/edit/42');
    expect(cardTitleLink).toHaveClass('after:absolute', 'after:inset-0', 'after:z-10');

    const previewLink = screen.getByTitle('预览');
    const editLink = screen.getByTitle('编辑');
    const ratingsLink = screen.getByTitle('评价管理');
    const deleteBtn = screen.getByTitle('删除');

    expect(previewLink).toHaveAttribute('href', '/play/lost-city');
    expect(editLink).toHaveAttribute('href', '/my/edit/42');
    expect(ratingsLink).toHaveAttribute('href', '/my/games/42/ratings');
    expect(deleteBtn).toBeInTheDocument();
    expect(previewLink.parentElement).toHaveClass('relative', 'z-20');
  });
});
