import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      {...props}>
      {children}
    </a>
  ),
}));

import SignInPage from '@/app/[locale]/sign-in/page';
import messages from '../../src/i18n/messages/en.json';

const { pushSpy, refreshSpy } = vi.hoisted(() => ({ pushSpy: vi.fn(), refreshSpy: vi.fn() }));
const { redirectAfterSignIn } = vi.hoisted(() => ({ redirectAfterSignIn: vi.fn() }));
const { sendVerificationOtp, signInWithOtp, signInWithPassword } = vi.hoisted(() => ({
  sendVerificationOtp: vi.fn(),
  signInWithOtp: vi.fn(),
  signInWithPassword: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushSpy, refresh: refreshSpy }),
}));

// 登录成功只允许整页跳转；这里同时留 router spy，防止将来退回到 push + refresh（issue #35）
vi.mock('@/lib/sign-in-redirect', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/sign-in-redirect')>();
  return { ...actual, redirectAfterSignIn };
});

vi.mock('@/lib/auth-client', () => ({
  authClient: {
    emailOtp: { sendVerificationOtp },
    signIn: { emailOtp: signInWithOtp, email: signInWithPassword },
  },
}));

// Base UI 的 OTP 输入在 jsdom 里交互成本高，这里退化成单个输入框，只保留 onValueChange 契约
vi.mock('@/components/ui/otp-field', () => ({
  OTPField: ({ onValueChange }: { onValueChange?: (value: string) => void }) => (
    <input
      data-testid="otp-input"
      onChange={(event) => onValueChange?.(event.target.value)}
    />
  ),
  OTPFieldInput: () => null,
}));

function renderPage() {
  return render(
    <NextIntlClientProvider
      messages={messages}
      locale="en">
      <SignInPage />
    </NextIntlClientProvider>,
  );
}

async function submitEmail(email: string) {
  fireEvent.change(screen.getByRole('textbox'), { target: { value: email } });
  fireEvent.click(screen.getByRole('button', { name: 'Send code' }));
  await waitFor(() => expect(screen.getByTestId('otp-input')).toBeInTheDocument());
}

beforeEach(() => {
  vi.clearAllMocks();
  sendVerificationOtp.mockResolvedValue({});
  signInWithOtp.mockResolvedValue({});
  signInWithPassword.mockResolvedValue({});
});

describe('SignInPage 登录成功后的跳转', () => {
  it('OTP 填满自动提交后整页跳转，不再走客户端路由', async () => {
    renderPage();
    await submitEmail('user@example.com');

    fireEvent.change(screen.getByTestId('otp-input'), { target: { value: '123456' } });

    await waitFor(() => expect(redirectAfterSignIn).toHaveBeenCalledWith(''));
    expect(pushSpy).not.toHaveBeenCalled();
    expect(refreshSpy).not.toHaveBeenCalled();
  });

  it('验证码错误时不跳转，并提示错误', async () => {
    signInWithOtp.mockResolvedValue({ error: { message: 'Invalid or expired code' } });

    renderPage();
    await submitEmail('user@example.com');
    fireEvent.change(screen.getByTestId('otp-input'), { target: { value: '000000' } });

    expect(await screen.findByText('Invalid or expired code')).toBeInTheDocument();
    expect(redirectAfterSignIn).not.toHaveBeenCalled();
    expect(pushSpy).not.toHaveBeenCalled();
  });

  it('root 密码登录成功后同样整页跳转', async () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Admin password sign-in' }));

    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'root@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    await waitFor(() => expect(redirectAfterSignIn).toHaveBeenCalledWith(''));
    expect(pushSpy).not.toHaveBeenCalled();
    expect(refreshSpy).not.toHaveBeenCalled();
  });
});
