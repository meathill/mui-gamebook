import { beforeEach, describe, expect, it, vi } from 'vitest';

const getPostBySlugMock = vi.fn();
const getPostAvailableLocalesMock = vi.fn();

vi.mock('@/lib/blog', () => ({
  getPostBySlug: (...args: unknown[]) => getPostBySlugMock(...args),
  getPostAvailableLocales: (...args: unknown[]) => getPostAvailableLocalesMock(...args),
  getCategoryLabel: (category: string) => category,
  stripLeadingCoverImage: (markdown: string) => markdown,
}));

vi.mock('next-intl/server', () => ({
  setRequestLocale: vi.fn(),
  getTranslations: vi.fn(async () => (key: string, params?: { title?: string }) => {
    if (key === 'notFound') return 'Article Not Found';
    if (key === 'coverAlt') return `${params?.title ?? ''} cover`;
    return key;
  }),
}));

vi.mock('@/i18n/navigation', () => ({
  Link: () => null,
}));

import { generateMetadata } from '@/app/[locale]/blog/[slug]/page';

describe('博客文章页 generateMetadata 动态 hreflang（issue #43）', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SITE_URL = 'https://muistory.com';
  });

  it('仅有中文版本的文章只输出 zh-CN 与 x-default，不输出 404 的 en / ja', async () => {
    getPostBySlugMock.mockResolvedValueOnce({
      id: '216',
      slug: 'novacatapult-invitation',
      title: '分享喜讯：本项目收到盛大 NovaCatapult 早期沟通邀约',
      description: 'MUI Gamebook 收到早期沟通邀约',
      coverUrl: 'https://i.muistory.com/cover.jpg',
      status: 'published',
    });
    getPostAvailableLocalesMock.mockResolvedValueOnce(['zh']);

    const meta = await generateMetadata({
      params: Promise.resolve({ locale: 'zh', slug: 'novacatapult-invitation' }),
    });

    expect(getPostBySlugMock).toHaveBeenCalledWith('novacatapult-invitation', { locale: 'zh-CN' });
    expect(getPostAvailableLocalesMock).toHaveBeenCalledWith('novacatapult-invitation');
    expect(meta.alternates).toEqual({
      canonical: '/blog/novacatapult-invitation',
      languages: {
        'zh-CN': '/blog/novacatapult-invitation',
        'x-default': '/blog/novacatapult-invitation',
      },
    });
    expect(meta.openGraph).toMatchObject({
      locale: 'zh_CN',
      url: 'https://muistory.com/blog/novacatapult-invitation',
    });
    expect((meta.openGraph as { alternateLocale?: string[] })?.alternateLocale).toBeUndefined();
  });

  it('当前语言不存在该文章时返回 noindex 且不输出 alternates', async () => {
    getPostBySlugMock.mockResolvedValueOnce(null);
    getPostAvailableLocalesMock.mockResolvedValueOnce(['zh']);

    const meta = await generateMetadata({
      params: Promise.resolve({ locale: 'en', slug: 'novacatapult-invitation' }),
    });

    expect(meta.title).toBe('Article Not Found');
    expect(meta.alternates).toBeUndefined();
    expect(meta.robots).toEqual({ index: false, follow: true });
  });

  it('中英双语文章在 zh 与 en 页面互指、包含自指并排除缺失的 ja', async () => {
    getPostBySlugMock
      .mockResolvedValueOnce({
        id: '212',
        slug: 'how-to-create-interactive-fiction-with-markdown',
        title: '如何用 Markdown 制作互动小说',
        description: '中文教程摘要',
        status: 'published',
      })
      .mockResolvedValueOnce({
        id: '312',
        slug: 'how-to-create-interactive-fiction-with-markdown',
        title: 'How to Create Interactive Fiction with Markdown',
        description: 'English guide summary',
        status: 'published',
      });
    getPostAvailableLocalesMock.mockResolvedValue(['zh', 'en']);

    const zhMeta = await generateMetadata({
      params: Promise.resolve({ locale: 'zh', slug: 'how-to-create-interactive-fiction-with-markdown' }),
    });
    const enMeta = await generateMetadata({
      params: Promise.resolve({ locale: 'en', slug: 'how-to-create-interactive-fiction-with-markdown' }),
    });

    const expectedLanguages = {
      'zh-CN': '/blog/how-to-create-interactive-fiction-with-markdown',
      en: '/en/blog/how-to-create-interactive-fiction-with-markdown',
      'x-default': '/blog/how-to-create-interactive-fiction-with-markdown',
    };

    expect(zhMeta.alternates).toEqual({
      canonical: '/blog/how-to-create-interactive-fiction-with-markdown',
      languages: expectedLanguages,
    });
    expect(enMeta.alternates).toEqual({
      canonical: '/en/blog/how-to-create-interactive-fiction-with-markdown',
      languages: expectedLanguages,
    });
    expect((zhMeta.openGraph as { alternateLocale?: string[] })?.alternateLocale).toEqual(['en_US']);
    expect((enMeta.openGraph as { alternateLocale?: string[] })?.alternateLocale).toEqual(['zh_CN']);
  });

  it('无中文版本或语言列表查询失败时，x-default 始终指向真实存在的语言页', async () => {
    getPostBySlugMock.mockResolvedValueOnce({
      id: '401',
      slug: 'jp-event',
      title: 'イベント案内',
      description: '日本語のみの記事',
      status: 'published',
    });
    getPostAvailableLocalesMock.mockResolvedValueOnce([]);

    const jaMeta = await generateMetadata({
      params: Promise.resolve({ locale: 'ja', slug: 'jp-event' }),
    });

    expect(jaMeta.alternates).toEqual({
      canonical: '/ja/blog/jp-event',
      languages: {
        ja: '/ja/blog/jp-event',
        'x-default': '/ja/blog/jp-event',
      },
    });
  });
});
