// IndexNow 共用模块（零外部依赖，兼容 Cloudflare Workers、Next.js、Vitest 与 Node 24 直接运行）。

export const DEFAULT_INDEXNOW_SITE_URL = 'https://muistory.com';

// 公开校验密钥，需与 packages/app/public/<INDEXNOW_KEY>.txt 内容保持一致
export const INDEXNOW_KEY = '4efa43308daf4116b4129837a320339a';

export const INDEXNOW_ENDPOINTS = ['https://api.indexnow.org/indexnow', 'https://yandex.com/indexnow'] as const;

export const INDEXNOW_BATCH_SIZE = 10_000;

const DEFAULT_TIMEOUT_MS = 10_000;

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

export interface SubmitIndexNowOptions {
  siteUrl?: string | null;
  key?: string;
  endpoints?: readonly string[];
  batchSize?: number;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

export interface IndexNowSubmitResult {
  ok: boolean;
  submitted: number;
  batches: number;
  endpoint?: string;
  status?: number;
  error?: string;
}

export function normalizeIndexNowSiteUrl(raw?: string | null): string {
  const trimmed = raw?.trim();
  if (!trimmed) return DEFAULT_INDEXNOW_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    if (!url.hostname) return DEFAULT_INDEXNOW_SITE_URL;
    return `${url.protocol}//${url.host}`;
  } catch {
    return DEFAULT_INDEXNOW_SITE_URL;
  }
}

export function isIndexNowEligibleSiteUrl(siteUrl: string, headlessMode?: string): boolean {
  if (headlessMode === 'true' || headlessMode === '1') return false;
  try {
    const parsed = new URL(siteUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '[::1]' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.endsWith('.workers.dev')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function buildCatalogIndexNowUrls(
  siteUrl: string,
  options?: { slugs?: Array<string | null | undefined>; tags?: Array<string | null | undefined> },
): string[] {
  const baseUrl = normalizeIndexNowSiteUrl(siteUrl);
  const prefixes = ['', '/en', '/ja'];
  const urls: string[] = [];
  const seen = new Set<string>();

  function pushUnique(url: string) {
    if (!seen.has(url)) {
      seen.add(url);
      urls.push(url);
    }
  }

  for (const prefix of prefixes) {
    pushUnique(`${baseUrl}${prefix || '/'}`);
    pushUnique(`${baseUrl}${prefix}/games`);
  }

  for (const rawSlug of options?.slugs ?? []) {
    const slug = rawSlug?.trim();
    if (!slug) continue;
    for (const prefix of prefixes) {
      pushUnique(`${baseUrl}${prefix}/play/${encodeURIComponent(slug)}`);
    }
  }

  for (const rawTag of options?.tags ?? []) {
    const tag = rawTag?.trim();
    if (!tag) continue;
    for (const prefix of prefixes) {
      pushUnique(`${baseUrl}${prefix}/tags/${encodeURIComponent(tag)}`);
    }
  }

  return urls;
}

function normalizeSubmitUrls(urls: string[], expectedHost: string): string[] {
  const deduped: string[] = [];
  const seen = new Set<string>();
  for (const rawUrl of urls) {
    const trimmed = rawUrl.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.host !== expectedHost) continue;
      const normalized = parsed.toString();
      if (!seen.has(normalized)) {
        seen.add(normalized);
        deduped.push(normalized);
      }
    } catch {
      // 忽略非法 URL
    }
  }
  return deduped;
}

async function postBatchToEndpoints(
  payload: IndexNowPayload,
  endpoints: readonly string[],
  timeoutMs: number,
  fetchImpl: typeof fetch,
): Promise<{ ok: true; endpoint: string; status: number } | { ok: false; error: string }> {
  const errors: string[] = [];

  for (const endpoint of endpoints) {
    try {
      const response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (response.ok || response.status === 202) {
        return { ok: true, endpoint, status: response.status };
      }

      const body = await response.text().catch(() => '');
      errors.push(`${endpoint} -> HTTP ${response.status}${body ? `: ${body.slice(0, 200)}` : ''}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      errors.push(`${endpoint} -> ${message}`);
    }
  }

  return { ok: false, error: errors.join('; ') || '所有 IndexNow 端点请求均失败' };
}

export async function submitIndexNow(
  urls: string[],
  options: SubmitIndexNowOptions = {},
): Promise<IndexNowSubmitResult> {
  const baseUrl = normalizeIndexNowSiteUrl(options.siteUrl);
  const host = new URL(baseUrl).host;
  const key = (options.key ?? INDEXNOW_KEY).trim();
  if (!key) {
    return { ok: false, submitted: 0, batches: 0, error: 'INDEXNOW_KEY 为空' };
  }

  const normalizedUrls = normalizeSubmitUrls(urls, host);
  if (normalizedUrls.length === 0) {
    return { ok: true, submitted: 0, batches: 0 };
  }

  const endpoints = options.endpoints ?? INDEXNOW_ENDPOINTS;
  const batchSize = Math.max(1, options.batchSize ?? INDEXNOW_BATCH_SIZE);
  const timeoutMs = Math.max(100, options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const fetchImpl = options.fetchImpl ?? fetch;

  let submitted = 0;
  let batches = 0;
  let lastEndpoint: string | undefined;
  let lastStatus: number | undefined;

  for (let offset = 0; offset < normalizedUrls.length; offset += batchSize) {
    const urlList = normalizedUrls.slice(offset, offset + batchSize);
    batches += 1;
    const payload: IndexNowPayload = {
      host,
      key,
      keyLocation: `${baseUrl}/${key}.txt`,
      urlList,
    };

    const batchResult = await postBatchToEndpoints(payload, endpoints, timeoutMs, fetchImpl);
    if (!batchResult.ok) {
      return {
        ok: false,
        submitted,
        batches,
        endpoint: lastEndpoint,
        status: lastStatus,
        error: batchResult.error,
      };
    }

    submitted += urlList.length;
    lastEndpoint = batchResult.endpoint;
    lastStatus = batchResult.status;
  }

  return {
    ok: true,
    submitted,
    batches,
    endpoint: lastEndpoint,
    status: lastStatus,
  };
}
