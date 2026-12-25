'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { authClient, isAdminSession } from '@/lib/auth-client';
import UserDropdown from '@/components/admin/UserDropdown';

interface HeaderProps {
  /** headless 模式下的站点名称 */
  siteName?: string;
}

function SignInButton({ label }: { label: string }) {
  return (
    <Link
      href="/sign-in"
      prefetch={false}
      className="bg-orange-500 text-white hover:bg-orange-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
      {label}
    </Link>
  );
}

/** 仅在客户端挂载后才挂载并订阅 session，避免并发水合重试触发 better-auth timer 风暴（issue #32） */
function HeaderSessionSlot({ signInLabel }: { signInLabel: string }) {
  const { data: session } = authClient.useSession();

  if (session) {
    return (
      <UserDropdown
        email={session.user.email || ''}
        isAdmin={isAdminSession(session.user)}
      />
    );
  }

  return <SignInButton label={signInLabel} />;
}

export default function Header({ siteName }: HeaderProps) {
  const [mounted, setMounted] = useState(false);
  const t = useTranslations('header');

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="shrink-0 flex items-center">
              <span className="text-xl font-bold text-gray-900 tracking-tight">{siteName || t('title')}</span>
            </Link>
            <nav className="hidden sm:flex items-center gap-6">
              <Link
                href="/games"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
                {t('games')}
              </Link>
              <Link
                href="/pricing"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
                {t('pricing')}
              </Link>
              <Link
                href="/skills"
                prefetch={false}
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
                {t('skills')}
              </Link>
              <Link
                href="/blog"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
                {t('blog')}
              </Link>
              <Link
                href="/about"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
                {t('about')}
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            {mounted ? <HeaderSessionSlot signInLabel={t('signIn')} /> : <SignInButton label={t('signIn')} />}
          </div>
        </div>
      </div>
    </header>
  );
}
