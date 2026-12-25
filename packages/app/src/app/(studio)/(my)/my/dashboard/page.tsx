'use client';

import { CaretRightIcon, GameControllerIcon, PlusIcon } from '@phosphor-icons/react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { isSupportedLocale, withLocalePrefix } from '@/i18n/config';
import SubscriptionCard from '@/components/my/SubscriptionCard';

export default function DashboardPage() {
  const t = useTranslations('my.dashboard');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
        <p className="text-gray-500 mt-1">{t('subtitle')}</p>
      </header>

      <SubscriptionCard />

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/my/games"
          className="group flex items-start justify-between gap-4 bg-white rounded-xl border border-gray-200/80 shadow-sm p-6 hover:border-orange-300 hover:shadow-md active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <div>
            <GameControllerIcon
              size={24}
              className="text-blue-600"
            />
            <p className="mt-3 font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
              {t('myGamesTitle')}
            </p>
            <p className="mt-1 text-sm text-gray-500">{t('myGamesDesc')}</p>
          </div>
          <CaretRightIcon
            size={20}
            className="text-gray-400 group-hover:text-orange-600 group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5"
            aria-hidden="true"
          />
        </Link>
        <Link
          href={withLocalePrefix('/create', locale)}
          className="group flex items-start justify-between gap-4 bg-white rounded-xl border border-gray-200/80 shadow-sm p-6 hover:border-orange-300 hover:shadow-md active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <div>
            <PlusIcon
              size={24}
              className="text-green-600"
            />
            <p className="mt-3 font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
              {t('createGameTitle')}
            </p>
            <p className="mt-1 text-sm text-gray-500">{t('createGameDesc')}</p>
          </div>
          <CaretRightIcon
            size={20}
            className="text-gray-400 group-hover:text-orange-600 group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      <p className="mt-8 text-sm text-gray-500">{t('gaNote')}</p>
    </div>
  );
}
