'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CreditCardIcon, SparkleIcon, TicketIcon } from '@phosphor-icons/react';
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

function formatPercent(usage: number, limit: number | null): number {
  if (!limit || limit <= 0) return 0;
  return Math.min(100, Math.round((usage / limit) * 100));
}

export default function BillingClient() {
  const t = useTranslations('my.billing');
  const tPlans = useTranslations('my.plans');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';
  const searchParams = useSearchParams();
  const checkoutState = searchParams.get('checkout');
  const [data, setData] = useState<SubscriptionSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [portalLoading, setPortalLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/user/subscription');
      const payload = (await response.json()) as SubscriptionSummary & { error?: string };
      if (!response.ok) {
        setError(payload.error || t('loadError'));
        return;
      }
      setData(payload);
    } catch (e) {
      setError((e as Error).message || t('loadError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void load();
  }, [load]);

  async function openPortal() {
    setPortalLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/stripe/portal', { method: 'POST' });
      const payload = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !payload.url) {
        setError(payload.error || t('portalError'));
        return;
      }
      window.location.href = payload.url;
    } catch (e) {
      setError((e as Error).message || t('portalError'));
    } finally {
      setPortalLoading(false);
    }
  }

  const planName =
    data?.planCode === 'pro'
      ? tPlans('proPlus')
      : data?.planCode === 'basic'
        ? tPlans('pro')
        : data?.planCode === 'admin'
          ? tPlans('admin')
          : tPlans('free');
  const percent = data ? formatPercent(data.periodUsage, data.periodLimit) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 mb-2">
        <TicketIcon className="w-6 h-6 text-orange-500" />
        <h1 className="text-2xl font-bold text-stone-900">{t('title')}</h1>
      </div>
      <p className="text-stone-600 mb-8">{t('subtitle')}</p>

      {checkoutState === 'success' ? (
        <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {t('checkoutSuccess')}
        </div>
      ) : null}

      {error ? (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : null}

      {loading ? <p className="text-stone-500">{t('loading')}</p> : null}

      {data ? (
        <div className="space-y-6">
          <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-stone-500 mb-1">{t('currentPlan')}</p>
                <p className="text-2xl font-bold text-stone-900 flex items-center gap-2">
                  {data.planCode === 'pro' ? <SparkleIcon className="w-6 h-6 text-orange-500" /> : null}
                  {planName}
                  {data.isUnlimited ? (
                    <span className="text-sm font-medium text-emerald-700">{t('unlimited')}</span>
                  ) : null}
                </p>
                {data.cancelAtPeriodEnd ? (
                  <p className="text-sm text-amber-700 mt-2">{t('cancelAtPeriodEndHint')}</p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2">
                {data.isSubscribed ? (
                  <button
                    type="button"
                    onClick={openPortal}
                    disabled={portalLoading}
                    className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-60">
                    <CreditCardIcon className="w-4 h-4" />
                    {portalLoading ? t('openingPortal') : t('manageSubscription')}
                  </button>
                ) : (
                  <Link
                    href={withLocalePrefix('/pricing', locale)}
                    className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600">
                    {t('upgradePlan')}
                  </Link>
                )}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm text-stone-600 mb-2">
                <span>{t('periodUsage')}</span>
                <span>
                  {data.isUnlimited
                    ? t('unlimitedLabel')
                    : `${formatTokens(data.periodUsage)} / ${data.periodLimit ? formatTokens(data.periodLimit) : '—'} M Token`}
                </span>
              </div>
              <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${percent >= 90 ? 'bg-red-500' : 'bg-orange-500'}`}
                  style={{ width: `${data.isUnlimited ? 8 : percent}%` }}
                />
              </div>
              {data.periodEnd ? (
                <p className="text-xs text-stone-500 mt-2">
                  {t('periodEnd', { date: new Date(data.periodEnd).toLocaleString(LOCALE_BCP47[locale]) })}
                </p>
              ) : (
                <p className="text-xs text-stone-500 mt-2">{t('freeHint')}</p>
              )}
            </div>
          </section>

          {!data.isSubscribed ? (
            <section className="rounded-2xl border border-dashed border-stone-300 p-6 text-sm text-stone-600">
              {t('upgradeCtaDesc')}
              <Link
                href={withLocalePrefix('/pricing', locale)}
                className="ml-1 text-orange-600 font-medium hover:underline">
                {t('viewPlans')}
              </Link>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
