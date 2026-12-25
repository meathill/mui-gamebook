import { cookies, headers } from 'next/headers';
import { defaultLocale, isSupportedLocale, type Locale } from './config';

export interface StudioMessages {
  my: Record<string, unknown>;
  editor: Record<string, unknown>;
}

function parseCookieValue(cookieHeader: string | null | undefined, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

/** 从请求头推断 Studio 语言：NEXT_LOCALE Cookie > locale Cookie > Referer 路径前缀 > Accept-Language > zh */
export function resolveStudioLocaleFromHeaders(input: {
  cookieHeader?: string | null;
  referer?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  const fromNextLocale = parseCookieValue(input.cookieHeader, 'NEXT_LOCALE');
  if (isSupportedLocale(fromNextLocale)) return fromNextLocale;

  const fromLegacyCookie = parseCookieValue(input.cookieHeader, 'locale');
  if (isSupportedLocale(fromLegacyCookie)) return fromLegacyCookie;

  if (input.referer) {
    try {
      const { pathname } = new URL(input.referer);
      const firstSegment = pathname.split('/')[1];
      if (isSupportedLocale(firstSegment)) return firstSegment;
    } catch {
      // 忽略无效 Referer，继续回退
    }
  }

  const acceptLanguage = input.acceptLanguage?.toLowerCase() ?? '';
  if (acceptLanguage) {
    const languages = acceptLanguage.split(',').map((part) => part.trim().split(';')[0] ?? '');
    for (const lang of languages) {
      if (lang.startsWith('ja')) return 'ja';
      if (lang.startsWith('en')) return 'en';
      if (lang.startsWith('zh')) return 'zh';
    }
  }

  return defaultLocale;
}

export async function resolveStudioLocale(): Promise<Locale> {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value ?? cookieStore.get('locale')?.value;
  if (isSupportedLocale(cookieLocale)) return cookieLocale;
  return resolveStudioLocaleFromHeaders({
    referer: headerStore.get('referer'),
    acceptLanguage: headerStore.get('accept-language'),
  });
}

export async function loadStudioMessages(locale: Locale): Promise<StudioMessages> {
  return (await import(`./studio/${locale}.json`)).default as StudioMessages;
}
