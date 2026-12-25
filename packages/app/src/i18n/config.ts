import type { Metadata } from 'next';

export const locales = ['zh', 'en', 'ja'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'zh';

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en',
  ja: 'ja',
};

export const LOCALE_OG: Record<Locale, string> = {
  zh: 'zh_CN',
  en: 'en_US',
  ja: 'ja_JP',
};

export const LOCALE_BCP47: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en',
  ja: 'ja-JP',
};

export const LOCALE_SITE_NAME: Record<Locale, string> = {
  zh: '姆伊游戏书',
  en: 'MuiStory',
  ja: 'MuiStory',
};

export const LOCALE_TITLE_SUFFIX: Record<Locale, string> = {
  zh: ' | 姆伊游戏书',
  en: ' | MuiStory',
  ja: ' | MuiStory',
};

export const LOCALE_CMS_MAP: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en',
  ja: 'ja',
};

export const LOCALE_LABELS: Record<Locale, string> = {
  zh: '中文',
  en: 'English',
  ja: '日本語',
};

export function isSupportedLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** 规范化路径前缀：默认语言 zh 无前缀，其余语言加 /{locale} */
export function withLocalePrefix(pathname: string, locale: Locale): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const clean = normalized.length > 1 ? normalized.replace(/\/+$/, '') : '/';
  if (locale === defaultLocale) return clean;
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`;
}

/** 生成 canonical + 全语言 hreflang（zh-CN / en / ja / x-default） */
export function buildLocaleAlternates(pathname: string, locale: Locale): NonNullable<Metadata['alternates']> {
  return {
    canonical: withLocalePrefix(pathname, locale),
    languages: {
      'zh-CN': withLocalePrefix(pathname, 'zh'),
      en: withLocalePrefix(pathname, 'en'),
      ja: withLocalePrefix(pathname, 'ja'),
      'x-default': withLocalePrefix(pathname, defaultLocale),
    },
  };
}
