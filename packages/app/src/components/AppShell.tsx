import { GoogleAnalytics } from '@next/third-parties/google';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import Clarity from '@/components/Clarity';
import ErrorReporter from '@/components/error-reporter';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import NavigationProgress from '@/components/navigation-progress';
import Providers from '@/components/Providers';
import { LOCALE_HTML_LANG, type Locale } from '@/i18n/config';

type AppShellProps = {
  locale: Locale;
  messages: Record<string, unknown>;
  children: ReactNode;
};

export default function AppShell({ locale, messages, children }: AppShellProps) {
  return (
    <html lang={LOCALE_HTML_LANG[locale]}>
      <head>
        {/* charSet/viewport 由 Next.js Metadata API 自动注入，这里手写会导致重复 meta 标签 */}
        <link
          rel="icon"
          href="/favicon.png"
          type="image/png"
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <NavigationProgress />
        <ErrorReporter />
        <NextIntlClientProvider
          locale={locale}
          messages={messages}>
          <Providers>
            <Header siteName={process.env.NEXT_PUBLIC_SITE_NAME} />
            <main className="grow flex flex-col">{children}</main>
            <Footer />
          </Providers>
        </NextIntlClientProvider>
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
        <Clarity />
      </body>
    </html>
  );
}
