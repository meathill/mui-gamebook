/**
 * 博客数据客户端：直连统一 Payload CMS（articles 集合）。
 *
 * 遵循多站点共用 CMS 架构（见 muicv packages/cms/collections/articles.ts）：
 * - 数据源以 CMS 为唯一依据（Single Source of Truth），本地不留静态数据根。
 * - 多站点通过 site=gamebook（兼容 muistory）隔离，绝不与 muicv 简历求职博文混淆。
 */

import { getCloudflareContext } from '@opennextjs/cloudflare';
import { cmsLocaleToLocale, locales, type Locale } from '@/i18n/config';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description?: string;
  content?: string | unknown;
  coverUrl?: string;
  category?: 'update' | 'tutorial' | 'story' | 'insight' | string;
  tags?: Array<{ tag: string }>;
  author?: string;
  publishedAt?: string;
  status: 'draft' | 'published';
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadResponse<T> {
  docs: T[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

const DEFAULT_CMS_URL = 'https://cms.muicv.com';
const DEFAULT_SITE = process.env.NEXT_PUBLIC_BLOG_SITE?.trim() || 'gamebook';

export function getCmsUrl(): string {
  const candidate = process.env.MUICV_CMS_URL?.trim() || process.env.NEXT_PUBLIC_CMS_API_URL?.trim();
  // 必须指向外部 Payload CMS，绝不能误配为 muistory.com 本站或相对路径，否则会陷入自我循环请求不存在的 /api/articles
  if (candidate && !candidate.includes('muistory.com')) {
    return candidate.replace(/\/$/, '');
  }
  return DEFAULT_CMS_URL;
}

/**
 * 请求 CMS 接口：优先走 Cloudflare Service Binding 直连 muicv-cms 进程，
 * 消除公网 DNS 解析与外部网络开销；在非 Worker 运行期安全降级到标准 fetch。
 */
async function fetchCmsEndpoint(pathWithQuery: string): Promise<Response> {
  const cmsUrl = getCmsUrl();
  const targetUrl = `${cmsUrl}${pathWithQuery}`;

  // 1. 优先通过 Cloudflare Service Binding（MUICV_CMS）直通目标 Worker
  try {
    const ctx = (await getCloudflareContext({ async: true })) as {
      env?: { MUICV_CMS?: { fetch: typeof fetch } };
    };
    const cmsFetcher = ctx?.env?.MUICV_CMS;
    if (cmsFetcher && typeof cmsFetcher.fetch === 'function') {
      const res = await cmsFetcher.fetch(targetUrl, {
        headers: { Accept: 'application/json' },
        cf: {
          cacheControl: 'public, max-age=86400, stale-while-revalidate=3600',
        },
        signal: AbortSignal.timeout(10000),
      } as RequestInit);
      // 线上环境 Worker 间 Service Binding 正常返回 200
      if (res.ok) {
        return res;
      }
      // 本地构建期 / 缺少本地目标 Worker 时 miniflare 会返回 503，降级走公网 fetch
      console.warn(`[blog] Service Binding 返回 HTTP ${res.status}，降级走公网 fetch`);
    }
  } catch {
    // 本地开发 / Node 测试环境 / 构建静态生成期无 Worker Context，安全降级到标准 fetch
  }

  // 2. 降级走标准 HTTP/HTTPS fetch
  return fetch(targetUrl, {
    headers: { Accept: 'application/json' },
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(10000),
  });
}

type RawCmsArticle = {
  id: number | string;
  site?: string;
  locale?: string;
  title?: string;
  slug?: string;
  status?: string;
  summary?: string;
  bodyMarkdown?: string;
  content?: unknown;
  coverUrl?: string;
  category?: string;
  tags?: Array<{ value?: string; tag?: string } | string>;
  author?: string;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  seoDescription?: string;
};

/** 从 Markdown 正文中提取第一张可用图片的 URL 作为卡片封面 */
function extractFirstImage(markdown?: string): string | undefined {
  if (!markdown) return undefined;
  const match = /!\[.*?\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/.exec(markdown);
  return match?.[1];
}

function isSameImageUrl(url1: string, url2: string): boolean {
  const u1 = url1.trim();
  const u2 = url2.trim();
  if (u1 === u2) return true;
  try {
    return decodeURI(u1) === decodeURI(u2);
  } catch {
    return false;
  }
}

/**
 * 如果 Markdown 开头第一行就是封面图语法（如在正文首行插入的封面图供元数据提取），
 * 由于文章详情页已在顶部独立渲染该封面 Hero 图，正文开头的重复封面图应当剥离，避免正文首图与顶部大图重复显示。
 */
export function stripLeadingCoverImage(markdown: string, coverUrl?: string): string {
  if (!markdown || !coverUrl) return markdown;
  const trimmed = markdown.trimStart();
  // 匹配 Markdown 语法: ![alt](url)
  const mdMatch = /^!\[.*?\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)\s*/.exec(trimmed);
  if (mdMatch) {
    const matchedUrl = mdMatch[1].trim();
    if (isSameImageUrl(matchedUrl, coverUrl)) {
      return trimmed.slice(mdMatch[0].length);
    }
  }
  // 匹配 HTML 语法: <img src="url" ... />
  const htmlMatch = /^<img[^>]+src=["']([^"']+)["'][^>]*>\s*/i.exec(trimmed);
  if (htmlMatch) {
    const matchedUrl = htmlMatch[1].trim();
    if (isSameImageUrl(matchedUrl, coverUrl)) {
      return trimmed.slice(htmlMatch[0].length);
    }
  }
  return markdown;
}

function normalizeCmsArticle(doc: RawCmsArticle): BlogPost {
  const rawContent = doc.bodyMarkdown || doc.content || '';
  const coverUrl =
    doc.coverUrl || (typeof rawContent === 'string' ? extractFirstImage(rawContent) : undefined) || '/hero-bg.png';
  const content = typeof rawContent === 'string' ? stripLeadingCoverImage(rawContent, coverUrl) : rawContent;
  const tags = Array.isArray(doc.tags)
    ? doc.tags
        .map((t) => {
          if (typeof t === 'string') return { tag: t };
          return { tag: t.value || t.tag || '' };
        })
        .filter((t) => Boolean(t.tag))
    : [];

  return {
    id: String(doc.id),
    title: doc.title || '',
    slug: doc.slug || '',
    description: doc.summary || doc.seoDescription || '',
    content,
    coverUrl,
    category: doc.category || 'update',
    tags,
    author: doc.author || '姆伊游戏书',
    publishedAt: doc.publishedAt || doc.createdAt,
    status: (doc.status as 'draft' | 'published') || 'published',
    createdAt: doc.createdAt || doc.publishedAt,
    updatedAt: doc.updatedAt || doc.publishedAt,
  };
}

const categoryLabels: Record<string, { zh: string; en: string; ja: string }> = {
  update: { zh: '产品更新', en: 'Updates', ja: 'アップデート' },
  tutorial: { zh: '教程', en: 'Tutorials', ja: 'チュートリアル' },
  story: { zh: '创作者故事', en: 'Creator Stories', ja: 'クリエイター事例' },
  insight: { zh: '行业观察', en: 'Insights', ja: 'インサイト' },
};

export async function getPublishedPosts(options?: {
  limit?: number;
  page?: number;
  category?: string;
  site?: string;
  locale?: string;
}): Promise<PayloadResponse<BlogPost>> {
  const { limit = 10, page = 1, category, site = DEFAULT_SITE, locale = 'zh-CN' } = options || {};
  const emptyResponse: PayloadResponse<BlogPost> = {
    docs: [],
    totalDocs: 0,
    limit,
    totalPages: 0,
    page,
    hasNextPage: false,
    hasPrevPage: false,
  };

  const cmsUrl = getCmsUrl();
  const params = new URLSearchParams({
    depth: '0',
    limit: String(limit),
    page: String(page),
    sort: '-publishedAt',
    'where[status][equals]': 'published',
    'where[site][equals]': site,
    'where[locale][equals]': locale,
  });

  if (category) {
    const labelKey = locale === 'en' ? 'en' : locale === 'ja' ? 'ja' : 'zh';
    const label = categoryLabels[category]?.[labelKey] || categoryLabels[category]?.zh || category;
    params.set('where[tags.value][equals]', label);
  }

  try {
    const res = await fetchCmsEndpoint(`/api/articles?${params.toString()}`);

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      console.warn(`[blog] 拉取文章列表失败 (${cmsUrl})，HTTP ${res.status}: ${errText.slice(0, 300)}`);
      return emptyResponse;
    }

    const data = (await res.json()) as {
      docs?: RawCmsArticle[];
      totalDocs?: number;
      totalPages?: number;
      page?: number;
      hasNextPage?: boolean;
      hasPrevPage?: boolean;
    };

    const rawDocs = Array.isArray(data.docs) ? data.docs : [];
    const docs = rawDocs.map(normalizeCmsArticle);
    const totalDocs = data.totalDocs ?? docs.length;
    const totalPages = data.totalPages ?? Math.max(1, Math.ceil(totalDocs / limit));

    return {
      docs,
      totalDocs,
      limit,
      totalPages,
      page,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  } catch (err) {
    console.warn(`[blog] 获取发布文章异常: ${err}`);
    return emptyResponse;
  }
}

export async function getPostBySlug(
  slug: string,
  options?: { site?: string; locale?: string },
): Promise<BlogPost | null> {
  const { site = DEFAULT_SITE, locale = 'zh-CN' } = options || {};
  const cmsUrl = getCmsUrl();

  try {
    const params = new URLSearchParams({
      depth: '0',
      limit: '1',
      'where[status][equals]': 'published',
      'where[site][equals]': site,
      'where[locale][equals]': locale,
      'where[slug][equals]': slug,
    });

    const res = await fetchCmsEndpoint(`/api/articles?${params.toString()}`);

    if (!res.ok) {
      console.warn(`[blog] 根据 slug 获取文章失败 (${slug}, ${cmsUrl})，HTTP ${res.status}`);
      return null;
    }

    const data = (await res.json()) as { docs?: RawCmsArticle[] };
    const raw = data.docs?.[0];
    return raw ? normalizeCmsArticle(raw) : null;
  } catch (err) {
    console.warn(`[blog] 根据 slug 获取文章异常 (${slug}): ${err}`);
    return null;
  }
}

export async function getPostAvailableLocales(slug: string, options?: { site?: string }): Promise<Locale[]> {
  const { site = DEFAULT_SITE } = options || {};
  const cmsUrl = getCmsUrl();

  try {
    const params = new URLSearchParams({
      depth: '0',
      limit: '20',
      'where[status][equals]': 'published',
      'where[site][equals]': site,
      'where[slug][equals]': slug,
      'select[locale]': 'true',
    });

    const res = await fetchCmsEndpoint(`/api/articles?${params.toString()}`);
    if (!res.ok) {
      console.warn(`[blog] 获取文章可用语言失败 (${slug}, ${cmsUrl})，HTTP ${res.status}`);
      return [];
    }

    const data = (await res.json()) as { docs?: Array<{ locale?: string }> };
    const rawDocs = Array.isArray(data.docs) ? data.docs : [];
    const found = new Set<Locale>();
    for (const doc of rawDocs) {
      const mapped = cmsLocaleToLocale(doc.locale);
      if (mapped) {
        found.add(mapped);
      }
    }
    return locales.filter((loc) => found.has(loc));
  } catch (err) {
    console.warn(`[blog] 获取文章可用语言异常 (${slug}): ${err}`);
    return [];
  }
}

export function getCategoryLabel(category: string, locale = 'zh'): string {
  return categoryLabels[category]?.[locale as 'zh' | 'en' | 'ja'] || category;
}
