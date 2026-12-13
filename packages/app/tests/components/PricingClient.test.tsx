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

import PricingClient from '@/components/pricing/PricingClient';

describe('PricingClient', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getSessionMock.mockResolvedValue({ data: null });
  });

  it('默认选中年付，并展示推荐年付', () => {
    render(<PricingClient isAuthenticated />);

    expect(screen.getByRole('button', { name: '年付 · 省 17%' })).toHaveAttribute(
      'class',
      expect.stringContaining('bg-stone-900'),
    );
    expect(screen.getAllByText('推荐年付').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\/ 年/).length).toBeGreaterThan(0);
  });

  it('未登录点订阅跳转登录页', async () => {
    render(<PricingClient isAuthenticated={false} />);

    fireEvent.click(screen.getAllByRole('button', { name: '立即订阅' })[0]);
    await waitFor(() => {
      expect(push).toHaveBeenCalledWith('/sign-in?redirect=/pricing');
    });
  });

  it('未传 isAuthenticated 时首屏不查 session，点击时按需查 session', async () => {
    render(<PricingClient />);

    expect(getSessionMock).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: '免费开始' }));
    await waitFor(() => {
      expect(getSessionMock).toHaveBeenCalledTimes(1);
      expect(push).toHaveBeenCalledWith('/sign-in');
    });
  });

  it('可切回月付', () => {
    render(<PricingClient isAuthenticated />);
    fireEvent.click(screen.getByRole('button', { name: '月付' }));
    expect(screen.getAllByText(/\/ 月/).length).toBeGreaterThan(0);
  });
});
