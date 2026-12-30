import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { getCloudflareContextMock, purgeEdgeHtmlCacheMock, submitIndexNowMock } = vi.hoisted(() => ({
  getCloudflareContextMock: vi.fn(),
  purgeEdgeHtmlCacheMock: vi.fn(),
  submitIndexNowMock: vi.fn(),
}));

vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}));

vi.mock('@opennextjs/cloudflare', () => ({
  getCloudflareContext: () => getCloudflareContextMock(),
}));

vi.mock('@/lib/workers-cache', () => ({
  EDGE_PURGE_DELAY_MS: 3000,
  purgeEdgeHtmlCache: (...args: unknown[]) => purgeEdgeHtmlCacheMock(...args),
}));

vi.mock('@/lib/indexnow', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/indexnow')>();
  return {
    ...actual,
    submitIndexNow: (...args: unknown[]) => submitIndexNowMock(...args),
  };
});

import { revalidatePath } from 'next/cache';
import { revalidatePublicCatalog } from '@/lib/public-cache';

describe('revalidatePublicCatalog', () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const originalHeadless = process.env.NEXT_PUBLIC_HEADLESS_MODE;

  beforeEach(() => {
    vi.clearAllMocks();
    getCloudflareContextMock.mockImplementation(() => {
      throw new Error('no cf context in unit test');
    });
    purgeEdgeHtmlCacheMock.mockResolvedValue(true);
    submitIndexNowMock.mockResolvedValue({ ok: true, submitted: 4, batches: 1, status: 200 });
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXT_PUBLIC_HEADLESS_MODE;
  });

  afterEach(() => {
    if (originalSiteUrl === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    if (originalHeadless === undefined) delete process.env.NEXT_PUBLIC_HEADLESS_MODE;
    else process.env.NEXT_PUBLIC_HEADLESS_MODE = originalHeadless;
  });

  it('始终刷新三语首页、目录和 sitemap', () => {
    revalidatePublicCatalog();

    expect(revalidatePath).toHaveBeenCalledWith('/');
    expect(revalidatePath).toHaveBeenCalledWith('/en');
    expect(revalidatePath).toHaveBeenCalledWith('/ja');
    expect(revalidatePath).toHaveBeenCalledWith('/games', 'layout');
    expect(revalidatePath).toHaveBeenCalledWith('/en/games', 'layout');
    expect(revalidatePath).toHaveBeenCalledWith('/ja/games', 'layout');
    expect(revalidatePath).toHaveBeenCalledWith('/blog', 'layout');
    expect(revalidatePath).toHaveBeenCalledWith('/en/blog', 'layout');
    expect(revalidatePath).toHaveBeenCalledWith('/ja/blog', 'layout');
    expect(revalidatePath).toHaveBeenCalledWith('/sitemap.xml');
  });

  it('带 slug、previousSlug、extraSlugs 与新旧 tags 时全部去重刷新', () => {
    revalidatePublicCatalog({
      slug: 'new-slug',
      previousSlug: 'old-slug',
      extraSlugs: ['old-slug', 'extra-slug'],
      tags: '["悬疑","河南"]',
      previousTags: '["河南","冒险"]',
    });

    expect(revalidatePath).toHaveBeenCalledWith('/play/new-slug');
    expect(revalidatePath).toHaveBeenCalledWith('/play/old-slug');
    expect(revalidatePath).toHaveBeenCalledWith('/play/extra-slug');
    expect(revalidatePath).toHaveBeenCalledWith(`/tags/${encodeURIComponent('悬疑')}`, 'layout');
    expect(revalidatePath).toHaveBeenCalledWith(`/tags/${encodeURIComponent('河南')}`, 'layout');
    expect(revalidatePath).toHaveBeenCalledWith(`/tags/${encodeURIComponent('冒险')}`, 'layout');
  });

  it('非法 tags 不会抛错', () => {
    expect(() => revalidatePublicCatalog({ tags: '{not-json' })).not.toThrow();
    expect(revalidatePath).toHaveBeenCalledTimes(10);
  });

  it('notifyIndexNow: true 且生产域名时，先 purge 边缘缓存再异步提交 IndexNow', async () => {
    const tasks: Promise<unknown>[] = [];
    const callOrder: string[] = [];
    purgeEdgeHtmlCacheMock.mockImplementation(async () => {
      callOrder.push('purge');
      return true;
    });
    submitIndexNowMock.mockImplementation(async () => {
      callOrder.push('indexnow');
      return { ok: true, submitted: 4, batches: 1, status: 200 };
    });

    getCloudflareContextMock.mockReturnValue({
      ctx: {
        cache: { purge: vi.fn() },
        waitUntil: (promise: Promise<unknown>) => {
          tasks.push(promise);
        },
      },
    });

    revalidatePublicCatalog({
      slug: 'demo-game',
      tags: ['悬疑'],
      notifyIndexNow: true,
    });

    expect(tasks).toHaveLength(1);
    await Promise.all(tasks);

    expect(callOrder).toEqual(['purge', 'indexnow']);
    expect(submitIndexNowMock).toHaveBeenCalledWith(
      [
        'https://muistory.com/',
        'https://muistory.com/games',
        'https://muistory.com/en',
        'https://muistory.com/en/games',
        'https://muistory.com/ja',
        'https://muistory.com/ja/games',
        'https://muistory.com/play/demo-game',
        'https://muistory.com/en/play/demo-game',
        'https://muistory.com/ja/play/demo-game',
        `https://muistory.com/tags/${encodeURIComponent('悬疑')}`,
        `https://muistory.com/en/tags/${encodeURIComponent('悬疑')}`,
        `https://muistory.com/ja/tags/${encodeURIComponent('悬疑')}`,
      ],
      { siteUrl: 'https://muistory.com' },
    );
  });

  it('notifyIndexNow 未开启或处于 localhost/headless 时仅 purge 不提交 IndexNow', async () => {
    const tasks: Promise<unknown>[] = [];
    getCloudflareContextMock.mockReturnValue({
      ctx: {
        cache: { purge: vi.fn() },
        waitUntil: (promise: Promise<unknown>) => {
          tasks.push(promise);
        },
      },
    });

    revalidatePublicCatalog({ slug: 'draft-game', notifyIndexNow: false });

    process.env.NEXT_PUBLIC_SITE_URL = 'http://localhost:3020';
    revalidatePublicCatalog({ slug: 'local-game', notifyIndexNow: true });

    await Promise.all(tasks);

    expect(purgeEdgeHtmlCacheMock).toHaveBeenCalledTimes(2);
    expect(submitIndexNowMock).not.toHaveBeenCalled();
  });
});

it('下架一部作品后，三语作者主页和其余公开作品的名片一起失效', async () => {
  const all = vi.fn().mockResolvedValue({ results: [{ code: 'abc123', slug: 'second', id: 2 }] });
  const bind = vi.fn(() => ({ all }));
  getCloudflareContextMock.mockReturnValue({ env: { DB: { prepare: () => ({ bind }) } } });
  await revalidatePublicCatalog({ ownerId: 'owner', slug: 'first' });
  expect(bind).toHaveBeenCalledWith('owner');
  for (const prefix of ['', '/en', '/ja']) {
    for (const route of ['/authors/abc123', '/play/first', '/play/second'])
      expect(revalidatePath).toHaveBeenCalledWith(prefix + route);
  }
});
