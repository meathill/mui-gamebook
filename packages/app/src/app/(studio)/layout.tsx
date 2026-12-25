import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import type { ReactNode } from 'react';
import AppShell from '@/components/AppShell';
import { pickClientMessages } from '@/i18n/client-messages';
import { defaultLocale, isSupportedLocale, LOCALE_SITE_NAME, LOCALE_TITLE_SUFFIX, type Locale } from '@/i18n/config';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';

export const dynamic = 'force-dynamic';

async function resolveStudioLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const fromCookie = cookieStore.get('NEXT_LOCALE')?.value ?? cookieStore.get('locale')?.value;
  return isSupportedLocale(fromCookie) ? fromCookie : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveStudioLocale();
  return {
    metadataBase: new URL(getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL)),
    title: {
      template: `%s${LOCALE_TITLE_SUFFIX[locale]}`,
      default: LOCALE_SITE_NAME[locale],
    },
    robots: { index: false, follow: false },
  };
}

export default async function StudioRootLayout({ children }: { children: ReactNode }) {
  const locale = await resolveStudioLocale();
  const loaded = (await import(`@/i18n/messages/${locale}.json`)).default as Record<string, unknown>;
  const clientMessages = pickClientMessages(loaded);

  return (
    <AppShell
      locale={locale}
      messages={clientMessages}>
      {children}
    </AppShell>
  );
}
