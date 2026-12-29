import { describe, expect, it } from 'vitest';
import {
  buildLocaleAlternates,
  cmsLocaleToLocale,
  isSupportedLocale,
  resolveXDefaultLocale,
  withLocalePrefix,
} from '@/i18n/config';

describe('i18n config helpers', () => {
  it('isSupportedLocale 仅接受 zh / en / ja', () => {
    expect(isSupportedLocale('zh')).toBe(true);
    expect(isSupportedLocale('en')).toBe(true);
    expect(isSupportedLocale('ja')).toBe(true);
    expect(isSupportedLocale('fr')).toBe(false);
    expect(isSupportedLocale(null)).toBe(false);
  });

  it('cmsLocaleToLocale 映射 CMS 语言代码并过滤本站未支持的语言', () => {
    expect(cmsLocaleToLocale('zh-CN')).toBe('zh');
    expect(cmsLocaleToLocale('zh')).toBe('zh');
    expect(cmsLocaleToLocale('en')).toBe('en');
    expect(cmsLocaleToLocale('ja')).toBe('ja');
    expect(cmsLocaleToLocale('fr')).toBeNull();
    expect(cmsLocaleToLocale('th')).toBeNull();
    expect(cmsLocaleToLocale(undefined)).toBeNull();
  });

  it('resolveXDefaultLocale 按 zh -> en -> 首个可用语言选择真实存在的默认目标', () => {
    expect(resolveXDefaultLocale(['zh'])).toBe('zh');
    expect(resolveXDefaultLocale(['zh', 'en', 'ja'])).toBe('zh');
    expect(resolveXDefaultLocale(['en', 'ja'])).toBe('en');
    expect(resolveXDefaultLocale(['ja'])).toBe('ja');
  });

  it('withLocalePrefix 保持默认语言 zh 无前缀并规范化尾斜杠', () => {
    expect(withLocalePrefix('/', 'zh')).toBe('/');
    expect(withLocalePrefix('/games/', 'zh')).toBe('/games');
    expect(withLocalePrefix('/', 'ja')).toBe('/ja');
    expect(withLocalePrefix('/games/', 'ja')).toBe('/ja/games');
    expect(withLocalePrefix('pricing', 'en')).toBe('/en/pricing');
  });

  it('buildLocaleAlternates 默认输出 canonical 与 zh-CN/en/ja/x-default', () => {
    const alternates = buildLocaleAlternates('/games', 'ja');
    expect(alternates.canonical).toBe('/ja/games');
    expect(alternates.languages).toEqual({
      'zh-CN': '/games',
      en: '/en/games',
      ja: '/ja/games',
      'x-default': '/games',
    });
  });

  it('buildLocaleAlternates 传入部分可用语言时仅输出实际存在的 hreflang，保持互指与自指（issue #43）', () => {
    const zhOnly = buildLocaleAlternates('/blog/novacatapult-invitation', 'zh', ['zh']);
    expect(zhOnly.canonical).toBe('/blog/novacatapult-invitation');
    expect(zhOnly.languages).toEqual({
      'zh-CN': '/blog/novacatapult-invitation',
      'x-default': '/blog/novacatapult-invitation',
    });

    const bilingualZh = buildLocaleAlternates('/blog/guide', 'zh', ['en', 'zh']);
    const bilingualEn = buildLocaleAlternates('/blog/guide', 'en', ['en', 'zh']);
    expect(bilingualZh.canonical).toBe('/blog/guide');
    expect(bilingualEn.canonical).toBe('/en/blog/guide');
    expect(bilingualZh.languages).toEqual({
      'zh-CN': '/blog/guide',
      en: '/en/blog/guide',
      'x-default': '/blog/guide',
    });
    expect(bilingualEn.languages).toEqual(bilingualZh.languages);

    const enJa = buildLocaleAlternates('/blog/overseas', 'ja', ['en', 'ja']);
    expect(enJa.canonical).toBe('/ja/blog/overseas');
    expect(enJa.languages).toEqual({
      en: '/en/blog/overseas',
      ja: '/ja/blog/overseas',
      'x-default': '/en/blog/overseas',
    });

    const fallbackSelf = buildLocaleAlternates('/blog/ja-only', 'ja', []);
    expect(fallbackSelf.canonical).toBe('/ja/blog/ja-only');
    expect(fallbackSelf.languages).toEqual({
      ja: '/ja/blog/ja-only',
      'x-default': '/ja/blog/ja-only',
    });
  });
});
