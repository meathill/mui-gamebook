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

const CMS_LOCALE_TO_APP_LOCALE: Record<string, Locale> = {
  'zh-CN': 'zh',
  zh: 'zh',
  en: 'en',
  ja: 'ja',
};

export function cmsLocaleToLocale(cmsLocale: unknown): Locale | null {
  if (typeof cmsLocale !== 'string') return null;
  return CMS_LOCALE_TO_APP_LOCALE[cmsLocale] ?? null;
}

export function resolveXDefaultLocale(availableLocales: readonly Locale[]): Locale {
  if (availableLocales.includes(defaultLocale)) return defaultLocale;
  if (availableLocales.includes('en')) return 'en';
  return availableLocales[0] ?? defaultLocale;
}

/** 规范化路径前缀：默认语言 zh 无前缀，其余语言加 /{locale} */
export function withLocalePrefix(pathname: string, locale: Locale): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const clean = normalized.length > 1 ? normalized.replace(/\/+$/, '') : '/';
  if (locale === defaultLocale) return clean;
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`;
}

/** 生成 canonical + 实际存在语言的 hreflang（含自指与真实存在的 x-default） */
export function buildLocaleAlternates(
  pathname: string,
  locale: Locale,
  availableLocales: readonly Locale[] = locales,
): NonNullable<Metadata['alternates']> {
  const activeSet = new Set<Locale>(availableLocales.length > 0 ? availableLocales : [locale]);
  activeSet.add(locale);
  const orderedLocales = locales.filter((item) => activeSet.has(item));

  const languages: Record<string, string> = {};
  for (const item of orderedLocales) {
    languages[LOCALE_HTML_LANG[item]] = withLocalePrefix(pathname, item);
  }
  languages['x-default'] = withLocalePrefix(pathname, resolveXDefaultLocale(orderedLocales));

  return {
    canonical: withLocalePrefix(pathname, locale),
    languages,
  };
}
