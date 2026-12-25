import { describe, expect, it } from 'vitest';
import enStudio from '@/i18n/studio/en.json';
import jaStudio from '@/i18n/studio/ja.json';
import zhStudio from '@/i18n/studio/zh.json';
import { resolveStudioLocaleFromHeaders } from '@/i18n/studio-locale';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...flattenKeys(value as Record<string, unknown>, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

describe('Studio i18n 词典与语言解析', () => {
  it('zh / en / ja 的 studio 词典键集合完全一致', () => {
    const zhKeys = flattenKeys(zhStudio as unknown as Record<string, unknown>);
    const enKeys = flattenKeys(enStudio as unknown as Record<string, unknown>);
    const jaKeys = flattenKeys(jaStudio as unknown as Record<string, unknown>);

    expect(enKeys).toEqual(zhKeys);
    expect(jaKeys).toEqual(zhKeys);
  });

  it('resolveStudioLocaleFromHeaders 按 NEXT_LOCALE > locale > Referer > Accept-Language > zh 解析', () => {
    expect(resolveStudioLocaleFromHeaders({})).toBe('zh');
    expect(
      resolveStudioLocaleFromHeaders({
        cookieHeader: 'NEXT_LOCALE=ja; locale=en',
        referer: 'https://muistory.com/en/pricing',
        acceptLanguage: 'zh-CN,zh;q=0.9',
      }),
    ).toBe('ja');
    expect(
      resolveStudioLocaleFromHeaders({
        cookieHeader: 'foo=1; locale=en',
        referer: 'https://muistory.com/ja/games',
        acceptLanguage: 'ja-JP,ja;q=0.9',
      }),
    ).toBe('en');
    expect(
      resolveStudioLocaleFromHeaders({
        referer: 'https://muistory.com/ja/pricing',
        acceptLanguage: 'en-US,en;q=0.9',
      }),
    ).toBe('ja');
    expect(
      resolveStudioLocaleFromHeaders({
        referer: 'not-a-valid-url',
        acceptLanguage: 'en-US,en;q=0.9',
      }),
    ).toBe('en');
    expect(
      resolveStudioLocaleFromHeaders({
        acceptLanguage: 'ja,en;q=0.8',
      }),
    ).toBe('ja');
    expect(
      resolveStudioLocaleFromHeaders({
        acceptLanguage: 'fr-FR,fr;q=0.9',
      }),
    ).toBe('zh');
  });
});
