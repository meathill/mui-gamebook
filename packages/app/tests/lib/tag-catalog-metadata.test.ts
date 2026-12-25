import { render } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const getGamesByTagMock = vi.fn();

vi.mock('@/lib/games', () => ({
  getGamesByTag: (...args: unknown[]) => getGamesByTagMock(...args),
}));

vi.mock('next-intl/server', () => ({
  getTranslations: vi.fn(async () => (key: string, params?: { tag?: string; count?: number }) => {
    if (key === 'pageDescription') return `浏览「${params?.tag ?? ''}」标签互动小说`;
    return `${key}:${params?.tag ?? params?.count ?? ''}`;
  }),
}));

vi.mock('@/i18n/navigation', () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => createElement('a', { href }, children),
}));

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => createElement('a', { href }, children),
}));

vi.mock('@/components/home/GameCard', () => ({
  default: ({ game }: { game: { slug: string; title: string } }) =>
    createElement('div', { 'data-testid': game.slug }, game.title),
}));

vi.mock('@/components/Pagination', () => ({
  default: () => createElement('nav', { 'data-testid': 'pagination' }),
}));

import { buildTagJsonLd, generateTagMetadata, TAG_PAGE_SIZE, TagCatalog } from '@/app/[locale]/tags/[tag]/tag-catalog';

describe('generateTagMetadata 空目录与有效目录索引策略（issue #30）', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('有对应可公开作品的标签页正常允许索引，不输出 noindex', async () => {
    getGamesByTagMock.mockResolvedValueOnce({
      games: [
        {
          slug: 'harry-potter-2-chamber-of-secrets',
          title: '哈利·波特与密室',
          description: '',
          cover_image: null,
          tags: ['哈利波特'],
          created_at: 1,
          updated_at: 2,
        },
      ],
      total: 1,
    });

    const meta = await generateTagMetadata('%E5%93%88%E5%88%A9%E6%B3%A2%E7%89%B9', 1);

    expect(getGamesByTagMock).toHaveBeenCalledWith('哈利波特', {
      limit: TAG_PAGE_SIZE,
      offset: 0,
    });
    expect(meta.title).toBe('pageTitle:哈利波特');
    expect(meta.alternates?.canonical).toBe('/tags/%E5%93%88%E5%88%A9%E6%B3%A2%E7%89%B9');
    expect(meta.robots).toBeUndefined();
  });

  it('真正没有任何可公开作品的空标签页返回 noindex, follow', async () => {
    getGamesByTagMock.mockResolvedValueOnce({
      games: [],
      total: 0,
    });

    const meta = await generateTagMetadata('不存在的标签', 1);

    expect(meta.robots).toEqual({ index: false, follow: true });
  });

  it('超出总页数的空分页同样返回 noindex, follow 并计算正确 offset', async () => {
    getGamesByTagMock.mockResolvedValueOnce({
      games: [],
      total: 5,
    });

    const meta = await generateTagMetadata('哈利波特', 3);

    expect(getGamesByTagMock).toHaveBeenCalledWith('哈利波特', {
      limit: TAG_PAGE_SIZE,
      offset: TAG_PAGE_SIZE * 2,
    });
    expect(meta.alternates?.canonical).toBe('/tags/哈利波特/p/3');
    expect(meta.robots).toEqual({ index: false, follow: true });
  });
});

describe('TagCatalog JSON-LD 结构化数据（issue #42）', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('第 1 页输出 CollectionPage + 3 级 BreadcrumbList 且编码 URL 与 canonical 一致', () => {
    const { breadcrumbLd, collectionPageLd } = buildTagJsonLd({
      tag: '%E5%86%92%E9%99%A9',
      description: '浏览「冒险」标签互动小说',
      page: 1,
      games: [
        { slug: 'adventure-1', title: '冒险故事 1' },
        { slug: 'adventure-2', title: '冒险故事 2' },
      ],
      total: 15,
      siteUrl: 'https://muistory.com',
      labels: { home: '首页', games: '互动小说', page: '第 1 页' },
    });

    expect(breadcrumbLd).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://muistory.com' },
        { '@type': 'ListItem', position: 2, name: '互动小说', item: 'https://muistory.com/games' },
        { '@type': 'ListItem', position: 3, name: '冒险' },
      ],
    });

    expect(collectionPageLd).toEqual({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '冒险',
      description: '浏览「冒险」标签互动小说',
      url: 'https://muistory.com/tags/%E5%86%92%E9%99%A9',
      inLanguage: 'zh-CN',
      isPartOf: {
        '@type': 'WebSite',
        name: '姆伊游戏书',
        url: 'https://muistory.com',
      },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: 15,
        itemListElement: [
          { '@type': 'ListItem', position: 1, url: 'https://muistory.com/play/adventure-1', name: '冒险故事 1' },
          { '@type': 'ListItem', position: 2, url: 'https://muistory.com/play/adventure-2', name: '冒险故事 2' },
        ],
      },
    });
  });

  it('分页（p/2）输出 /p/2 canonical、4 级面包屑与正确的 ItemList 起始 position，且未编码中文入参也输出百分号编码', () => {
    const { breadcrumbLd, collectionPageLd } = buildTagJsonLd({
      tag: '多分支',
      description: '浏览「多分支」标签互动小说',
      page: 2,
      games: [{ slug: 'branch-13', title: '分支作品 13' }],
      total: 13,
      siteUrl: 'https://muistory.com',
      labels: { home: '首页', games: '互动小说', page: '第 2 页' },
    });

    expect(breadcrumbLd.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: '首页', item: 'https://muistory.com' },
      { '@type': 'ListItem', position: 2, name: '互动小说', item: 'https://muistory.com/games' },
      {
        '@type': 'ListItem',
        position: 3,
        name: '多分支',
        item: 'https://muistory.com/tags/%E5%A4%9A%E5%88%86%E6%94%AF',
      },
      { '@type': 'ListItem', position: 4, name: '第 2 页' },
    ]);
    expect(collectionPageLd.url).toBe('https://muistory.com/tags/%E5%A4%9A%E5%88%86%E6%94%AF/p/2');
    expect(collectionPageLd.mainEntity).toEqual({
      '@type': 'ItemList',
      numberOfItems: 13,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: TAG_PAGE_SIZE + 1,
          url: 'https://muistory.com/play/branch-13',
          name: '分支作品 13',
        },
      ],
    });
  });

  it('空目录不输出空 mainEntity，且不包含 Product / 评分 / 评论字段', () => {
    const { collectionPageLd } = buildTagJsonLd({
      tag: '空标签',
      description: 'desc',
      page: 1,
      games: [],
      total: 0,
      siteUrl: 'https://muistory.com',
    });

    expect(collectionPageLd.mainEntity).toBeUndefined();
    const serialized = JSON.stringify(collectionPageLd);
    expect(serialized).not.toContain('Product');
    expect(serialized).not.toContain('aggregateRating');
    expect(serialized).not.toContain('review');
  });

  it('TagCatalog 组件渲染两段可解析的 application/ld+json 脚本', async () => {
    getGamesByTagMock.mockResolvedValueOnce({
      games: [
        {
          slug: 'magic-story',
          title: '魔法物语',
          description: 'desc',
          cover_image: null,
          tags: ['魔法'],
          created_at: 1,
          updated_at: 2,
        },
      ],
      total: 1,
    });

    const jsx = await TagCatalog({ tag: '%E9%AD%94%E6%B3%95', page: 1 });
    const { container } = render(jsx);
    const scripts = container.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts).toHaveLength(2);

    const parsed = Array.from(scripts).map((el) => JSON.parse(el.textContent ?? '{}'));
    expect(parsed.map((item) => item['@type'])).toEqual(['BreadcrumbList', 'CollectionPage']);
    expect(parsed[1].name).toBe('魔法');
    expect(parsed[1].url).toBe('https://muistory.com/tags/%E9%AD%94%E6%B3%95');
    const html = container.innerHTML;
    expect(html).not.toContain('"Product"');
    expect(html).not.toContain('aggregateRating');
  });
});
