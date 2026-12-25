import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import JsonLd from '@/components/JsonLd';
import PricingClient, { type PricingClientCopy } from '@/components/pricing/PricingClient';
import PricingCompare from '@/components/pricing/PricingCompare';
import PricingFaq from '@/components/pricing/PricingFaq';
import { buildLocaleAlternates, LOCALE_OG, LOCALE_SITE_NAME, withLocalePrefix, type Locale } from '@/i18n/config';
import { routing } from '@/i18n/routing';

export const revalidate = 3600;

const FAQ_INDICES = ['1', '2', '3', '4', '5', '6', '7', '8'] as const;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'pricing' });
  const title = t('pageTitle');
  const description = t('pageDescription');
  const siteName = LOCALE_SITE_NAME[locale];

  return {
    title,
    description,
    keywords: t('keywords').split(','),
    alternates: buildLocaleAlternates('/pricing', locale),
    openGraph: {
      title,
      description,
      url: withLocalePrefix('/pricing', locale),
      type: 'website',
      locale: LOCALE_OG[locale],
      siteName,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function PricingPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations('pricing');
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const homeUrl = `${baseUrl}${withLocalePrefix('/', locale)}`;
  const pageUrl = `${baseUrl}${withLocalePrefix('/pricing', locale)}`;

  const copy: PricingClientCopy = {
    title: t('title'),
    subtitle: t('subtitle'),
    intervalMonth: t('intervalMonth'),
    intervalYear: t('intervalYear'),
    popular: t('popular'),
    recommendedYearly: t('recommendedYearly'),
    perForever: t('perForever'),
    perYear: t('perYear'),
    perMonth: t('perMonth'),
    freeQuota: t('freeQuota'),
    paidQuotaTemplate: t.raw('paidQuota') as string,
    yearlyNote: t('yearlyNote'),
    ctaFree: t('ctaFree'),
    ctaRedirecting: t('ctaRedirecting'),
    ctaSubscribe: t('ctaSubscribe'),
    checkoutError: t('checkoutError'),
    howItWorksTitle: t('howItWorksTitle'),
    howItWorksBody: t('howItWorksBody'),
    signInRedirectPath: withLocalePrefix('/sign-in', locale),
    plans: [
      {
        code: 'free',
        name: t('plans.free.name'),
        monthlyPriceUsd: 0,
        yearlyPriceUsd: 0,
        monthlyTokenLimit: 0,
        features: [t('plans.free.f1'), t('plans.free.f2'), t('plans.free.f3'), t('plans.free.f4')],
      },
      {
        code: 'basic',
        name: t('plans.basic.name'),
        monthlyPriceUsd: 9.98,
        yearlyPriceUsd: 99.98,
        monthlyTokenLimit: 1_000_000,
        features: [t('plans.basic.f1'), t('plans.basic.f2'), t('plans.basic.f3'), t('plans.basic.f4')],
      },
      {
        code: 'pro',
        name: t('plans.pro.name'),
        monthlyPriceUsd: 19.98,
        yearlyPriceUsd: 199.98,
        monthlyTokenLimit: 2_000_000,
        highlight: true,
        features: [t('plans.pro.f1'), t('plans.pro.f2'), t('plans.pro.f3'), t('plans.pro.f4')],
      },
    ],
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('breadcrumbHome'), item: homeUrl },
      { '@type': 'ListItem', position: 2, name: t('breadcrumbPricing'), item: pageUrl },
    ],
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_INDICES.map((idx) => ({
      '@type': 'Question',
      name: t(`faq.q${idx}`),
      acceptedAnswer: {
        '@type': 'Answer',
        text: t(`faq.a${idx}`),
      },
    })),
  };

  const offerCatalogLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: t('productName'),
    description: t('pageDescription'),
    url: pageUrl,
    brand: { '@type': 'Brand', name: t('brandName') },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: '0',
      highPrice: '199.98',
      offerCount: 5,
      offers: [
        {
          '@type': 'Offer',
          name: t('plans.free.name'),
          price: '0',
          priceCurrency: 'USD',
          description: t('plans.free.offerDescription'),
        },
        {
          '@type': 'Offer',
          name: t('plans.basic.offerMonthlyName'),
          price: '9.98',
          priceCurrency: 'USD',
          description: t('plans.basic.offerMonthlyDescription'),
        },
        {
          '@type': 'Offer',
          name: t('plans.basic.offerYearlyName'),
          price: '99.98',
          priceCurrency: 'USD',
          description: t('plans.basic.offerYearlyDescription'),
        },
        {
          '@type': 'Offer',
          name: t('plans.pro.offerMonthlyName'),
          price: '19.98',
          priceCurrency: 'USD',
          description: t('plans.pro.offerMonthlyDescription'),
        },
        {
          '@type': 'Offer',
          name: t('plans.pro.offerYearlyName'),
          price: '199.98',
          priceCurrency: 'USD',
          description: t('plans.pro.offerYearlyDescription'),
        },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={offerCatalogLd} />
      <PricingClient copy={copy} />
      <PricingCompare />
      <PricingFaq />
    </div>
  );
}
