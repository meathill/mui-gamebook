import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const getPublishedGamesMock = vi.fn();
const getAllTagsMock = vi.fn();
const getPublishedPostsMock = vi.fn();

vi.mock('@/lib/games', () => ({
  getPublishedGames: () => getPublishedGamesMock(),
  getAllTags: () => getAllTagsMock(),
}));

vi.mock('@/lib/blog', () => ({
  getPublishedPosts: (...args: unknown[]) => getPublishedPostsMock(...args),
}));

import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import zhMessages from '@/i18n/messages/zh.json';
import enMessages from '@/i18n/messages/en.json';
import jaMessages from '@/i18n/messages/ja.json';

describe('sitemap / robots URL 规范化', () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  beforeEach(() => {
    getPublishedGamesMock.mockResolvedValue([]);
    getAllTagsMock.mockResolvedValue([]);
    getPublishedPostsMock.mockResolvedValue({ docs: [] });
  });

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    }
  });

  it('sitemap 静态条目全部是 https，且没有请求时刻 lastmod', async () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'http://muistory.com/';

    const entries = await sitemap();

    expect(entries.every((entry) => entry.url.startsWith('https://muistory.com'))).toBe(true);
    expect(entries.some((entry) => entry.url.startsWith('http://'))).toBe(false);
    const home = entries.find((entry) => entry.url === 'https://muistory.com');
    expect(home?.lastModified).toBeUndefined();
  });

  it('sitemap 包含 /open（页脚/首页/关于页均有内链，防孤儿页回归）', async () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://muistory.com';

    const entries = await sitemap();

    expect(entries.some((entry) => entry.url === 'https://muistory.com/open')).toBe(true);
  });

  it('sitemap 游戏条目带 updated_at，协议仍是 https', async () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'http://muistory.com';
    getPublishedGamesMock.mockResolvedValue([{ slug: 'demo', updated_at: 1_700_000_000 }]);

    const entries = await sitemap();
    const game = entries.find((entry) => entry.url.endsWith('/play/demo'));

    expect(game?.url).toBe('https://muistory.com/play/demo');
    expect(game?.lastModified).toEqual(new Date(1_700_000_000 * 1000));
  });

  it('sitemap 不含 minigames 相关条目（已下线）', async () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://muistory.com';

    const entries = await sitemap();

    expect(entries.some((entry) => entry.url.includes('/minigames'))).toBe(false);
  });

  it('数据源 reject 时 sitemap 仍正常返回静态条目，不抛错', async () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://muistory.com';
    getPublishedGamesMock.mockRejectedValue(new Error('D1 unavailable'));
    getAllTagsMock.mockRejectedValue(new Error('D1 unavailable'));
    getPublishedPostsMock.mockRejectedValue(new Error('CMS unavailable'));

    const entries = await sitemap();

    expect(entries.length).toBeGreaterThan(0);
    expect(entries.every((entry) => entry.url.startsWith('https://muistory.com'))).toBe(true);
  });

  it.each([
    ['undefined', undefined],
    ['null', null],
    ['NaN', Number.NaN],
    ['脏字符串', 'not-a-number'],
  ])('updated_at 为%s等脏值时不含 Invalid Date，sitemap 不 500', async (_label, dirty) => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://muistory.com';
    getPublishedGamesMock.mockResolvedValue([{ slug: 'dirty-ts', updated_at: dirty }]);

    const entries = await sitemap();
    const game = entries.find((entry) => entry.url.endsWith('/play/dirty-ts'));

    expect(game?.lastModified).toBeUndefined();
    // Invalid Date 会让 Next 序列化 sitemap 时抛 Invalid time value
    expect(() => {
      if (game?.lastModified instanceof Date) game.lastModified.toISOString();
    }).not.toThrow();
  });

  it('updated_at 为毫秒级时间戳时按毫秒解析', async () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://muistory.com';
    getPublishedGamesMock.mockResolvedValue([{ slug: 'ms-ts', updated_at: 1_700_000_000_000 }]);

    const entries = await sitemap();
    const game = entries.find((entry) => entry.url.endsWith('/play/ms-ts'));

    expect(game?.lastModified).toEqual(new Date(1_700_000_000_000));
  });

  it('robots sitemap 地址强制 https 且去掉尾斜杠，并屏蔽多语言登录页', () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'http://muistory.com/';

    const config = robots();
    expect(config.sitemap).toBe('https://muistory.com/sitemap.xml');
    const rule = Array.isArray(config.rules) ? config.rules[0] : config.rules;
    expect(rule?.disallow).toEqual(expect.arrayContaining(['/sign-in', '/en/sign-in', '/ja/sign-in', '/preview/']));
  });

  it('sitemap 输出三语条目与 alternates.languages hreflang', async () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://muistory.com';

    const entries = await sitemap();
    const home = entries.find((entry) => entry.url === 'https://muistory.com');
    const jaHome = entries.find((entry) => entry.url === 'https://muistory.com/ja');
    const enHome = entries.find((entry) => entry.url === 'https://muistory.com/en');

    expect(home?.alternates?.languages).toEqual({
      'zh-CN': 'https://muistory.com',
      en: 'https://muistory.com/en',
      ja: 'https://muistory.com/ja',
      'x-default': 'https://muistory.com',
    });
    expect(jaHome).toBeDefined();
    expect(enHome).toBeDefined();
  });

  it('页脚文案含 /open 入口（中英日），孤儿页不再复发', () => {
    expect(zhMessages.footer.open).toBeTruthy();
    expect(enMessages.footer.open).toBeTruthy();
    expect(jaMessages.footer.open).toBeTruthy();
  });

  it('sitemap 博客条目仅输出 CMS 实际已发布语言的 URL 与 hreflang，并解析 ISO updatedAt（issue #43）', async () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://muistory.com';
    getPublishedPostsMock.mockImplementation(async (options?: { locale?: string }) => {
      if (options?.locale === 'zh-CN') {
        return {
          docs: [
            { slug: 'novacatapult-invitation', updatedAt: '2026-11-01T03:59:43.472Z' },
            { slug: 'bilingual-guide', updatedAt: '2026-10-25T13:45:09.575Z' },
          ],
        };
      }
      if (options?.locale === 'en') {
        return {
          docs: [{ slug: 'bilingual-guide', updatedAt: '2026-10-26T00:00:00.000Z' }],
        };
      }
      return { docs: [] };
    });

    const entries = await sitemap();

    const zhOnly = entries.find((entry) => entry.url === 'https://muistory.com/blog/novacatapult-invitation');
    expect(zhOnly).toBeDefined();
    expect(zhOnly?.lastModified).toEqual(new Date('2026-11-01T03:59:43.472Z'));
    expect(zhOnly?.alternates?.languages).toEqual({
      'zh-CN': 'https://muistory.com/blog/novacatapult-invitation',
      'x-default': 'https://muistory.com/blog/novacatapult-invitation',
    });
    expect(entries.some((entry) => entry.url === 'https://muistory.com/en/blog/novacatapult-invitation')).toBe(false);
    expect(entries.some((entry) => entry.url === 'https://muistory.com/ja/blog/novacatapult-invitation')).toBe(false);

    const biZh = entries.find((entry) => entry.url === 'https://muistory.com/blog/bilingual-guide');
    const biEn = entries.find((entry) => entry.url === 'https://muistory.com/en/blog/bilingual-guide');
    const biJa = entries.find((entry) => entry.url === 'https://muistory.com/ja/blog/bilingual-guide');
    expect(biJa).toBeUndefined();
    expect(biZh?.alternates?.languages).toEqual({
      'zh-CN': 'https://muistory.com/blog/bilingual-guide',
      en: 'https://muistory.com/en/blog/bilingual-guide',
      'x-default': 'https://muistory.com/blog/bilingual-guide',
    });
    expect(biEn?.alternates?.languages).toEqual(biZh?.alternates?.languages);
  });
});
