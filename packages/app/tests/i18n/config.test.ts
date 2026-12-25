import { describe, expect, it } from 'vitest';
import { buildLocaleAlternates, isSupportedLocale, withLocalePrefix } from '@/i18n/config';

describe('i18n config helpers', () => {
  it('isSupportedLocale 仅接受 zh / en / ja', () => {
    expect(isSupportedLocale('zh')).toBe(true);
    expect(isSupportedLocale('en')).toBe(true);
    expect(isSupportedLocale('ja')).toBe(true);
    expect(isSupportedLocale('fr')).toBe(false);
    expect(isSupportedLocale(null)).toBe(false);
  });

  it('withLocalePrefix 保持默认语言 zh 无前缀并规范化尾斜杠', () => {
    expect(withLocalePrefix('/', 'zh')).toBe('/');
    expect(withLocalePrefix('/games/', 'zh')).toBe('/games');
    expect(withLocalePrefix('/', 'ja')).toBe('/ja');
    expect(withLocalePrefix('/games/', 'ja')).toBe('/ja/games');
    expect(withLocalePrefix('pricing', 'en')).toBe('/en/pricing');
  });

  it('buildLocaleAlternates 输出 canonical 与 zh-CN/en/ja/x-default', () => {
    const alternates = buildLocaleAlternates('/games', 'ja');
    expect(alternates.canonical).toBe('/ja/games');
    expect(alternates.languages).toEqual({
      'zh-CN': '/games',
      en: '/en/games',
      ja: '/ja/games',
      'x-default': '/games',
    });
  });
});
