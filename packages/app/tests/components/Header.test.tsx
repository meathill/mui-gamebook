import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../src/i18n/messages/en.json';

const { useSessionMock, isAdminSessionMock } = vi.hoisted(() => ({
  useSessionMock: vi.fn(),
  isAdminSessionMock: vi.fn(() => false),
}));

vi.mock('@/lib/auth-client', () => ({
  authClient: {
    useSession: useSessionMock,
  },
  isAdminSession: isAdminSessionMock,
}));

vi.mock('@/components/admin/UserDropdown', () => ({
  default: ({ email, isAdmin }: { email: string; isAdmin: boolean }) => (
    <div
      data-testid="user-dropdown"
      data-email={email}
      data-admin={String(isAdmin)}>
      {email}
    </div>
  ),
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

import Header from '@/components/Header';

function renderWithIntl(ui: React.ReactNode) {
  return render(
    <NextIntlClientProvider
      messages={messages}
      locale="en">
      {ui}
    </NextIntlClientProvider>,
  );
}

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useSessionMock.mockReturnValue({ data: null, isPending: false });
  });

  it('SSR 阶段直接渲染登录链接且不触发 authClient.useSession 订阅', () => {
    const html = renderToStaticMarkup(
      <NextIntlClientProvider
        messages={messages}
        locale="en">
        <Header />
      </NextIntlClientProvider>,
    );

    expect(useSessionMock).not.toHaveBeenCalled();
    expect(html).toContain('href="/sign-in"');
    expect(html).not.toContain('w-20 h-9');
  });

  it('挂载后无会话时继续显示登录链接', () => {
    renderWithIntl(<Header />);

    expect(useSessionMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('link', { name: 'Sign In' })).toHaveAttribute('href', '/sign-in');
    expect(screen.queryByTestId('user-dropdown')).not.toBeInTheDocument();
  });

  it('挂载后存在会话时渲染 UserDropdown', () => {
    useSessionMock.mockReturnValue({
      data: { user: { email: 'creator@example.com', isAdmin: true } },
      isPending: false,
    });
    isAdminSessionMock.mockReturnValue(true);

    renderWithIntl(<Header />);

    expect(useSessionMock).toHaveBeenCalledTimes(1);
    const dropdown = screen.getByTestId('user-dropdown');
    expect(dropdown).toHaveAttribute('data-email', 'creator@example.com');
    expect(dropdown).toHaveAttribute('data-admin', 'true');
  });
});
