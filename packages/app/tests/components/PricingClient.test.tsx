import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const { push, getSessionMock } = vi.hoisted(() => ({
  push: vi.fn(),
  getSessionMock: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}));

vi.mock('@/lib/auth-client', () => ({
  authClient: {
    getSession: getSessionMock,
  },
}));

import PricingClient, { type PricingClientCopy } from '@/components/pricing/PricingClient';

const copy: PricingClientCopy = {
  title: '订阅套餐',
  subtitle: '说明',
  intervalMonth: '月付',
  intervalYear: '年付 · 省 17%',
  popular: '热门',
  recommendedYearly: '推荐年付',
  perForever: '/ 永久',
  perYear: '/ 年',
  perMonth: '/ 月',
  freeQuota: '每日体验额度',
  paidQuotaTemplate: '每月 {tokens} M Token',
  yearlyNote: '年付约 17% 优惠',
  ctaFree: '免费开始',
  ctaRedirecting: '跳转支付中…',
  ctaSubscribe: '立即订阅',
  checkoutError: '创建支付会话失败',
  howItWorksTitle: '额度怎么算？',
  howItWorksBody: '说明正文',
  signInRedirectPath: '/sign-in',
  plans: [
    { code: 'free', name: '免费', monthlyPriceUsd: 0, yearlyPriceUsd: 0, monthlyTokenLimit: 0, features: ['免费创作'] },
    {
      code: 'basic',
      name: 'Pro',
      monthlyPriceUsd: 9.98,
      yearlyPriceUsd: 99.98,
      monthlyTokenLimit: 1_000_000,
      features: ['生图'],
    },
    {
      code: 'pro',
      name: 'Pro+',
      monthlyPriceUsd: 19.98,
      yearlyPriceUsd: 199.98,
      monthlyTokenLimit: 2_000_000,
      highlight: true,
      features: ['视频'],
    },
  ],
};

describe('PricingClient', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getSessionMock.mockResolvedValue({ data: null });
  });

  it('默认选中年付，并展示推荐年付', () => {
    render(
      <PricingClient
        isAuthenticated
        copy={copy}
      />,
    );

    expect(screen.getByRole('button', { name: '年付 · 省 17%' })).toHaveAttribute(
      'class',
      expect.stringContaining('bg-stone-900'),
    );
    expect(screen.getAllByText('推荐年付').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\/ 年/).length).toBeGreaterThan(0);
  });

  it('未登录点订阅跳转登录页', async () => {
    render(
      <PricingClient
        isAuthenticated={false}
        copy={copy}
      />,
    );

    fireEvent.click(screen.getAllByRole('button', { name: '立即订阅' })[0]);
    await waitFor(() => {
      expect(push).toHaveBeenCalledWith('/sign-in?redirect=%2Fpricing');
    });
  });

  it('未传 isAuthenticated 时首屏不查 session，点击时按需查 session', async () => {
    render(<PricingClient copy={copy} />);

    expect(getSessionMock).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: '免费开始' }));
    await waitFor(() => {
      expect(getSessionMock).toHaveBeenCalledTimes(1);
      expect(push).toHaveBeenCalledWith('/sign-in');
    });
  });

  it('可切回月付', () => {
    render(
      <PricingClient
        isAuthenticated
        copy={copy}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: '月付' }));
    expect(screen.getAllByText(/\/ 月/).length).toBeGreaterThan(0);
  });
});
