import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import AppShell from '@/components/AppShell';
import { pickClientMessages } from '@/i18n/client-messages';
import { LOCALE_SITE_NAME, LOCALE_TITLE_SUFFIX } from '@/i18n/config';
import { loadStudioMessages, resolveStudioLocale } from '@/i18n/studio-locale';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';

export const dynamic = 'force-dynamic';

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
  const [loaded, studioMessages] = await Promise.all([
    import(`@/i18n/messages/${locale}.json`).then((mod) => mod.default as Record<string, unknown>),
    loadStudioMessages(locale),
  ]);
  const clientMessages = {
    ...pickClientMessages(loaded),
    ...studioMessages,
  };

  return (
    <AppShell
      locale={locale}
      messages={clientMessages}>
      {children}
    </AppShell>
  );
}
