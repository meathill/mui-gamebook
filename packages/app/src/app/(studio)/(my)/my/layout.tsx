'use client';

import { authClient } from '@/lib/auth-client';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { isSupportedLocale, withLocalePrefix } from '@/i18n/config';
import MyNav from '@/components/my/MyNav';
import CreateGameModal from '@/components/admin/CreateGameModal';

export default function MyLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations('my');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const pathname = usePathname();

  // 登录后回跳到原本要去的页面，避免"点开始创作 → 登录 → 回首页"丢失意图
  useEffect(() => {
    if (!isPending && !session) {
      router.push(`${withLocalePrefix('/sign-in', locale)}?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, session, router, pathname, locale]);

  if (isPending) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">{t('loading')}</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:gap-8">
          <aside className="lg:w-56 flex-shrink-0">
            <div className="sticky top-6">
              <header className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">{t('nav.heading')}</h2>
                <CreateGameModal />
              </header>

              <MyNav />
            </div>
          </aside>

          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
