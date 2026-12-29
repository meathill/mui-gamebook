import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getCategoryLabel,
  getPostAvailableLocales,
  getPostBySlug,
  getPublishedPosts,
  stripLeadingCoverImage,
} from '@/lib/blog';

const mockGetCloudflareContext = vi.fn();
vi.mock('@opennextjs/cloudflare', () => ({
  getCloudflareContext: (...args: unknown[]) => mockGetCloudflareContext(...args),
}));

describe('blog client library (CMS articles)', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.unstubAllEnvs();
    mockGetCloudflareContext.mockReset();
    mockGetCloudflareContext.mockImplementation(() => {
      throw new Error('Not in Cloudflare Worker context');
    });
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('直连 Payload CMS articles 端点拉取文章列表，正确格式化参数', async () => {
    const mockDoc = {
      id: 101,
      site: 'gamebook',
      locale: 'zh-CN',
      title: '测试文章',
      slug: 'test-post',
      summary: '文章摘要内容',
      bodyMarkdown: '正文内容 ![封面图](https://i.muistory.com/cover.jpg)',
      tags: [{ value: 'AI' }, { value: '创作' }],
      author: '姆伊游戏书',
      publishedAt: '2026-10-25T12:00:00.000Z',
      status: 'published',
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ docs: [mockDoc], totalDocs: 1, totalPages: 1 }),
    });
    globalThis.fetch = fetchMock;

    const res = await getPublishedPosts({ category: 'update', page: 1, limit: 10 });

    expect(fetchMock).toHaveBeenCalled();
    const calledUrl = fetchMock.mock.calls[0][0] as string;
    expect(calledUrl).toContain('/api/articles');
    expect(calledUrl).toContain('where%5Bsite%5D%5Bequals%5D=gamebook');
    expect(calledUrl).toContain('where%5Btags.value%5D%5Bequals%5D=%E4%BA%A7%E5%93%81%E6%9B%B4%E6%96%B0');

    expect(res.docs.length).toBe(1);
    expect(res.docs[0].id).toBe('101');
    expect(res.docs[0].slug).toBe('test-post');
    expect(res.docs[0].description).toBe('文章摘要内容');
    expect(res.docs[0].coverUrl).toBe('https://i.muistory.com/cover.jpg');
    expect(res.docs[0].tags).toEqual([{ tag: 'AI' }, { tag: '创作' }]);
  });

  it('按 slug 查询单篇文章', async () => {
    const mockDoc = {
      id: 102,
      site: 'gamebook',
      locale: 'zh-CN',
      title: '单篇测试',
      slug: 'single-slug',
      summary: '单篇简介',
      bodyMarkdown: '正文正文',
      author: '姆伊游戏书',
      status: 'published',
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ docs: [mockDoc] }),
    });
    globalThis.fetch = fetchMock;

    const post = await getPostBySlug('single-slug');
    expect(fetchMock).toHaveBeenCalled();
    const calledUrl = fetchMock.mock.calls[0][0] as string;
    expect(calledUrl).toContain('where%5Bslug%5D%5Bequals%5D=single-slug');
    expect(post).not.toBeNull();
    expect(post?.title).toBe('单篇测试');
  });

  it('fetch 异常时安全返回空数组，不抛错也不回退本地死根', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    const res = await getPublishedPosts();
    expect(res.docs).toEqual([]);
    expect(res.totalDocs).toBe(0);

    const post = await getPostBySlug('not-exist');
    expect(post).toBeNull();
  });

  it('getCategoryLabel 翻译映射', () => {
    expect(getCategoryLabel('update', 'zh')).toBe('产品更新');
    expect(getCategoryLabel('update', 'en')).toBe('Updates');
    expect(getCategoryLabel('tutorial')).toBe('教程');
    expect(getCategoryLabel('unknown_category')).toBe('unknown_category');
  });

  it('getCmsUrl 默认返回 https://cms.muicv.com，且防御本站 muistory.com 误配置', async () => {
    const { getCmsUrl } = await import('@/lib/blog');

    // 默认情况
    expect(getCmsUrl()).toBe('https://cms.muicv.com');

    // 误配为本站域名（导致死循环 404）时，必须自动回退至线上统一 CMS
    vi.stubEnv('NEXT_PUBLIC_CMS_API_URL', 'https://muistory.com');
    expect(getCmsUrl()).toBe('https://cms.muicv.com');

    vi.stubEnv('MUICV_CMS_URL', 'https://muistory.com/');
    expect(getCmsUrl()).toBe('https://cms.muicv.com');

    // 正确配置独立外部 CMS 地址时，正常采纳并去除末尾斜杠
    vi.stubEnv('MUICV_CMS_URL', 'https://custom-cms.test.com/');
    expect(getCmsUrl()).toBe('https://custom-cms.test.com');
  });

  it('当 Cloudflare Service Binding MUICV_CMS 存在时，优先走 Service Binding 直连', async () => {
    const mockFetcher = {
      fetch: vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ docs: [{ id: 999, slug: 'binding-post', title: '直连文章' }] }),
      }),
    };

    mockGetCloudflareContext.mockResolvedValue({
      env: { MUICV_CMS: mockFetcher },
    });

    const post = await getPostBySlug('binding-post');
    expect(mockFetcher.fetch).toHaveBeenCalled();
    const calledUrl = mockFetcher.fetch.mock.calls[0][0] as string;
    expect(calledUrl).toContain('/api/articles');
    expect(calledUrl).toContain('where%5Bslug%5D%5Bequals%5D=binding-post');
    expect(post?.title).toBe('直连文章');
  });

  it('stripLeadingCoverImage 仅剥离正文开头的重复封面图，保留非开头配图', () => {
    const cover = 'https://i.muistory.com/cover.jpg';

    // 1. 开头 Markdown 图片且与 coverUrl 一致 -> 剥离
    const md = '![封面大图](https://i.muistory.com/cover.jpg)\n\n正文第一段';
    expect(stripLeadingCoverImage(md, cover)).toBe('正文第一段');

    // 2. 开头 HTML <img> 且与 coverUrl 一致 -> 剥离
    const html = '<img src="https://i.muistory.com/cover.jpg" alt="封面" />\n\n正文内容';
    expect(stripLeadingCoverImage(html, cover)).toBe('正文内容');

    // 3. 正文中间的配图 -> 保留
    const middle = '正文第一段\n\n![中间图](https://i.muistory.com/cover.jpg)\n\n正文第二段';
    expect(stripLeadingCoverImage(middle, cover)).toBe(middle);

    // 4. 开头图片但 URL 与 coverUrl 不一致 -> 保留
    const different = '![其他图](https://i.muistory.com/other.jpg)\n\n正文内容';
    expect(stripLeadingCoverImage(different, cover)).toBe(different);
  });

  it('getPostBySlug 提取正文首图作为 coverUrl，同时从 content 中剥离重复的首图', async () => {
    const mockDoc = {
      id: 214,
      site: 'gamebook',
      locale: 'zh-CN',
      title: '双图测试',
      slug: 'double-image-post',
      summary: '测试摘要',
      bodyMarkdown: '![首图封面](https://i.muistory.com/cover.jpg)\n\n正文开始叙述...',
      author: '姆伊游戏书',
      status: 'published',
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ docs: [mockDoc] }),
    });

    const post = await getPostBySlug('double-image-post');
    expect(post).not.toBeNull();
    expect(post?.coverUrl).toBe('https://i.muistory.com/cover.jpg');
    // content 中已剥离重复的首图
    expect(post?.content).toBe('正文开始叙述...');
  });

  it('支持 ja 分类标签映射与 locale=ja 查询参数', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ docs: [], totalDocs: 0, totalPages: 0, page: 1 }),
    });
    globalThis.fetch = fetchMock;

    expect(getCategoryLabel('update', 'ja')).toBe('アップデート');
    expect(getCategoryLabel('tutorial', 'ja')).toBe('チュートリアル');

    await getPublishedPosts({ category: 'update', locale: 'ja' });
    const calledUrl = String(fetchMock.mock.calls[0][0]);
    expect(calledUrl).toContain('where%5Blocale%5D%5Bequals%5D=ja');
    expect(calledUrl).toContain(encodeURIComponent('アップデート'));
  });

  it('getPostAvailableLocales 查询同 slug 已发布语言版本并过滤非本站支持语言（issue #43）', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        docs: [
          { id: 1, locale: 'ja' },
          { id: 2, locale: 'fr' },
          { id: 3, locale: 'zh-CN' },
          { id: 4, locale: 'zh-CN' },
          { id: 5, locale: 'de' },
        ],
      }),
    });
    globalThis.fetch = fetchMock;

    const available = await getPostAvailableLocales('multi-post');
    const calledUrl = String(fetchMock.mock.calls[0][0]);
    expect(calledUrl).toContain('/api/articles');
    expect(calledUrl).toContain('where%5Bstatus%5D%5Bequals%5D=published');
    expect(calledUrl).toContain('where%5Bsite%5D%5Bequals%5D=gamebook');
    expect(calledUrl).toContain('where%5Bslug%5D%5Bequals%5D=multi-post');
    expect(calledUrl).toContain('select%5Blocale%5D=true');
    expect(available).toEqual(['zh', 'ja']);
  });

  it('getPostAvailableLocales 在请求失败或异常时返回空数组，不抛错', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 502 });
    expect(await getPostAvailableLocales('err-post')).toEqual([]);

    globalThis.fetch = vi.fn().mockRejectedValue(new Error('timeout'));
    expect(await getPostAvailableLocales('err-post')).toEqual([]);
  });
});
