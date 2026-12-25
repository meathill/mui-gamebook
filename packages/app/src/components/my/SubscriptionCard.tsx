'use client';

import { useQuery } from '@tanstack/react-query';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { CreditCardIcon, SparkleIcon } from '@phosphor-icons/react';
import { isSupportedLocale, LOCALE_BCP47, withLocalePrefix } from '@/i18n/config';

interface SubscriptionSummary {
  planCode: 'free' | 'admin' | 'basic' | 'pro';
  isSubscribed: boolean;
  isUnlimited: boolean;
  periodStart: string | null;
  periodEnd: string | null;
  periodUsage: number;
  periodLimit: number | null;
  cancelAtPeriodEnd: boolean;
  subscriptionStatus: string | null;
}

function formatTokens(value: number): string {
  return value.toLocaleString('en-US');
}

export default function SubscriptionCard() {
  const t = useTranslations('my.subscriptionCard');
  const tPlans = useTranslations('my.plans');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';
  const { data, isLoading } = useQuery<SubscriptionSummary>({
    queryKey: ['user', 'subscription'],
    queryFn: async () => {
      const res = await fetch('/api/user/subscription');
      if (!res.ok) throw new Error('Failed to fetch subscription');
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="bg-stone-100/70 border border-stone-200/90 rounded-xl p-6 mb-8 text-sm text-gray-500">
        {t('loading')}
      </div>
    );
  }
  if (!data) return null;

  const planName =
    data.planCode === 'pro'
      ? tPlans('proPlus')
      : data.planCode === 'basic'
        ? tPlans('pro')
        : data.planCode === 'admin'
          ? tPlans('admin')
          : tPlans('free');
  const percent =
    data.periodLimit && data.periodLimit > 0
      ? Math.min(100, Math.round((data.periodUsage / data.periodLimit) * 100))
      : 0;

  return (
    <section className="bg-stone-100/70 border border-stone-200/90 rounded-xl p-6 mb-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500 mb-1">{t('currentPlan')}</p>
          <p className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            {data.planCode === 'pro' ? (
              <SparkleIcon
                size={24}
                className="text-orange-500"
              />
            ) : null}
            {planName}
            {data.isUnlimited ? <span className="text-sm font-medium text-emerald-700">{t('unlimited')}</span> : null}
            {data.cancelAtPeriodEnd ? (
              <span className="text-sm font-medium text-amber-700">{t('cancelAtPeriodEnd')}</span>
            ) : null}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {data.isSubscribed
              ? data.periodEnd
                ? t('periodEnd', { date: new Date(data.periodEnd).toLocaleString(LOCALE_BCP47[locale]) })
                : t('active')
              : t('freeHint')}
          </p>
        </div>
        <Link
          href="/my/billing"
          className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 active:scale-[0.98] transition-all">
          <CreditCardIcon size={16} />
          {t('billingCta')}
        </Link>
      </div>

      {data.isSubscribed && data.periodLimit ? (
        <div className="mt-5">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>{t('periodQuota')}</span>
            <span>
              {formatTokens(data.periodUsage)} / {formatTokens(data.periodLimit)} M Token
            </span>
          </div>
          <div
            role="progressbar"
            aria-label={t('periodQuota')}
            aria-valuemin={0}
            aria-valuemax={data.periodLimit}
            aria-valuenow={Math.min(data.periodLimit, data.periodUsage)}
            className="h-2 rounded-full bg-stone-200/80 overflow-hidden">
            <div
              className={`h-full rounded-full ${percent >= 90 ? 'bg-red-500' : 'bg-orange-500'}`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-gray-600">
          {t('upgradeHint')}
          <Link
            href={withLocalePrefix('/pricing', locale)}
            className="ml-1 text-orange-600 font-medium hover:underline active:opacity-75 transition-opacity">
            {t('viewPlans')}
          </Link>
        </p>
      )}
    </section>
  );
}
