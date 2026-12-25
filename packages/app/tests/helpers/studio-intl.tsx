import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactElement, ReactNode } from 'react';
import enMessages from '@/i18n/messages/en.json';
import jaMessages from '@/i18n/messages/ja.json';
import zhMessages from '@/i18n/messages/zh.json';
import enStudio from '@/i18n/studio/en.json';
import jaStudio from '@/i18n/studio/ja.json';
import zhStudio from '@/i18n/studio/zh.json';
import type { Locale } from '@/i18n/config';

const MESSAGES_BY_LOCALE: Record<Locale, Record<string, unknown>> = {
  zh: { ...zhMessages, ...zhStudio },
  en: { ...enMessages, ...enStudio },
  ja: { ...jaMessages, ...jaStudio },
};

export function StudioIntlProvider({ locale = 'zh', children }: { locale?: Locale; children: ReactNode }) {
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={MESSAGES_BY_LOCALE[locale]}>
      {children}
    </NextIntlClientProvider>
  );
}

export function renderWithStudioIntl(ui: ReactElement, locale: Locale = 'zh') {
  return render(<StudioIntlProvider locale={locale}>{ui}</StudioIntlProvider>);
}
