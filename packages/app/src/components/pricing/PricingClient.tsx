'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckIcon, SparkleIcon, StarIcon } from '@phosphor-icons/react/dist/ssr';
import { authClient } from '@/lib/auth-client';

type BillingInterval = 'month' | 'year';
type PlanCode = 'free' | 'basic' | 'pro';

export interface PricingPlanCopy {
  code: PlanCode;
  name: string;
  monthlyPriceUsd: number;
  yearlyPriceUsd: number;
  monthlyTokenLimit: number;
  features: string[];
  highlight?: boolean;
}

export interface PricingClientCopy {
  title: string;
  subtitle: string;
  intervalMonth: string;
  intervalYear: string;
  popular: string;
  recommendedYearly: string;
  perForever: string;
  perYear: string;
  perMonth: string;
  freeQuota: string;
  paidQuotaTemplate: string;
  yearlyNote: string;
  ctaFree: string;
  ctaRedirecting: string;
  ctaSubscribe: string;
  checkoutError: string;
  howItWorksTitle: string;
  howItWorksBody: string;
  signInRedirectPath: string;
  plans: PricingPlanCopy[];
}

function formatTokens(value: number): string {
  if (value >= 1_000_000) return `${value / 1_000_000}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}K`;
  return String(value);
}

export default function PricingClient({
  isAuthenticated,
  copy,
}: {
  isAuthenticated?: boolean;
  copy: PricingClientCopy;
}) {
  const router = useRouter();
  const [interval, setInterval] = useState<BillingInterval>('year');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const priceLabel = useMemo(() => {
    return (plan: PricingPlanCopy) => {
      if (plan.code === 'free') return '$0';
      const amount = interval === 'year' ? plan.yearlyPriceUsd : plan.monthlyPriceUsd;
      return `$${amount.toFixed(2)}`;
    };
  }, [interval]);

  async function resolveAuthenticated(): Promise<boolean> {
    if (typeof isAuthenticated === 'boolean') return isAuthenticated;
    try {
      const result = await authClient.getSession();
      return Boolean(result.data?.session || result.data?.user);
    } catch {
      return false;
    }
  }

  async function handleSubscribe(planCode: PlanCode) {
    const authed = await resolveAuthenticated();
    if (planCode === 'free') {
      router.push(authed ? '/my/dashboard' : copy.signInRedirectPath);
      return;
    }
    if (!authed) {
      router.push(`${copy.signInRedirectPath}?redirect=${encodeURIComponent('/pricing')}`);
      return;
    }

    setLoadingPlan(planCode);
    setError(null);
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planCode, interval }),
      });
      const data = (await response.json()) as { url?: string; error?: string; code?: string };
      if (response.status === 409 && data.code === 'ALREADY_SUBSCRIBED') {
        window.location.href = '/my/billing';
        return;
      }
      if (!response.ok || !data.url) {
        setError(data.error || copy.checkoutError);
        return;
      }
      window.location.href = data.url;
    } catch (e) {
      setError((e as Error).message || copy.checkoutError);
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-900 mb-4">{copy.title}</h1>
        <p className="text-stone-600 max-w-2xl mx-auto">{copy.subtitle}</p>
      </div>

      <div className="flex justify-center mb-10">
        <div className="inline-flex rounded-full bg-stone-100 p-1">
          {(
            [
              { key: 'month', label: copy.intervalMonth },
              { key: 'year', label: copy.intervalYear },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setInterval(item.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                interval === item.key ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
              }`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <div className="max-w-xl mx-auto mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-3">
        {copy.plans.map((plan) => {
          const isYearDeal = interval === 'year' && plan.code !== 'free';
          return (
            <div
              key={plan.code}
              className={`relative rounded-2xl border p-6 bg-white shadow-sm ${
                plan.highlight ? 'border-orange-500 ring-2 ring-orange-200' : 'border-stone-200'
              }`}>
              {plan.highlight ? (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
                  <StarIcon className="w-3.5 h-3.5" />
                  {copy.popular}
                </div>
              ) : null}
              {interval === 'year' && plan.code !== 'free' ? (
                <div
                  className={`absolute -top-3 ${plan.highlight ? 'right-4' : 'left-4'} rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white`}>
                  {copy.recommendedYearly}
                </div>
              ) : null}

              <div className="flex items-center gap-2 mb-2">
                {plan.code === 'pro' ? <SparkleIcon className="w-5 h-5 text-orange-500" /> : null}
                <h2 className="text-xl font-bold text-stone-900">{plan.name}</h2>
              </div>

              <div className="mb-1">
                <span className="text-4xl font-extrabold text-stone-900">{priceLabel(plan)}</span>
                <span className="text-stone-500 text-sm ml-1">
                  {plan.code === 'free' ? copy.perForever : interval === 'year' ? copy.perYear : copy.perMonth}
                </span>
              </div>
              <p className="text-sm text-stone-500 mb-5">
                {plan.code === 'free'
                  ? copy.freeQuota
                  : copy.paidQuotaTemplate.replace('{tokens}', formatTokens(plan.monthlyTokenLimit))}
              </p>
              {isYearDeal ? <p className="text-xs text-emerald-700 mb-4">{copy.yearlyNote}</p> : null}

              <ul className="space-y-2 mb-6">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-stone-700">
                    <CheckIcon className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                disabled={loadingPlan === plan.code}
                onClick={() => handleSubscribe(plan.code)}
                className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-60 ${
                  plan.highlight
                    ? 'bg-orange-500 text-white hover:bg-orange-600'
                    : 'bg-stone-900 text-white hover:bg-stone-800'
                }`}>
                {plan.code === 'free'
                  ? copy.ctaFree
                  : loadingPlan === plan.code
                    ? copy.ctaRedirecting
                    : copy.ctaSubscribe}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-12 rounded-2xl bg-stone-50 border border-stone-200 p-6 text-sm text-stone-600 leading-relaxed">
        <p className="font-medium text-stone-900 mb-2">{copy.howItWorksTitle}</p>
        <p>{copy.howItWorksBody}</p>
      </div>
    </div>
  );
}
