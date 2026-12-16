import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

const mockUseLinkStatus = vi.fn(() => ({ pending: false }));

vi.mock('next/link', () => ({
  useLinkStatus: () => mockUseLinkStatus(),
}));

import PaginationLinkIndicator from '@/components/PaginationLinkIndicator';

describe('PaginationLinkIndicator', () => {
  it('未处于导航 pending 时正常渲染原内容', () => {
    mockUseLinkStatus.mockReturnValue({ pending: false });

    render(
      <PaginationLinkIndicator>
        <span>2</span>
      </PaginationLinkIndicator>,
    );

    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.queryByText('页面加载中')).not.toBeInTheDocument();
  });

  it('导航 pending 时渲染旋转指示器与 data-pending/aria-busy 标记', () => {
    mockUseLinkStatus.mockReturnValue({ pending: true });

    const { container } = render(
      <PaginationLinkIndicator>
        <span>2</span>
      </PaginationLinkIndicator>,
    );

    expect(screen.queryByText('2')).not.toBeInTheDocument();
    expect(screen.getByText('页面加载中')).toBeInTheDocument();
    const indicator = container.querySelector('[data-pending="true"]');
    expect(indicator).toHaveAttribute('aria-busy', 'true');
  });
});
