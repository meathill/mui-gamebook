import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import {
  buildCatalogIndexNowUrls,
  INDEXNOW_ENDPOINTS,
  INDEXNOW_KEY,
  isIndexNowEligibleSiteUrl,
  normalizeIndexNowSiteUrl,
  submitIndexNow,
} from '@/lib/indexnow';

describe('indexnow 共用模块（issue #42）', () => {
  it('public/<INDEXNOW_KEY>.txt 文件存在且内容与常量一致', () => {
    const keyFile = resolve(process.cwd(), 'packages/app/public', `${INDEXNOW_KEY}.txt`);
    const fallbackFile = resolve(process.cwd(), 'public', `${INDEXNOW_KEY}.txt`);
    const targetPath = existsSync(keyFile) ? keyFile : fallbackFile;
    expect(existsSync(targetPath)).toBe(true);
    expect(readFileSync(targetPath, 'utf-8').trim()).toBe(INDEXNOW_KEY);
  });

  it('normalizeIndexNowSiteUrl 规范化协议与去除尾部路径', () => {
    expect(normalizeIndexNowSiteUrl()).toBe('https://muistory.com');
    expect(normalizeIndexNowSiteUrl('https://muistory.com/')).toBe('https://muistory.com');
    expect(normalizeIndexNowSiteUrl('muistory.com/games')).toBe('https://muistory.com');
  });

  it('isIndexNowEligibleSiteUrl 仅放行公网非无头 HTTPS 站点', () => {
    expect(isIndexNowEligibleSiteUrl('https://muistory.com')).toBe(true);
    expect(isIndexNowEligibleSiteUrl('https://muistory.com', 'false')).toBe(true);
    expect(isIndexNowEligibleSiteUrl('https://muistory.com', 'true')).toBe(false);
    expect(isIndexNowEligibleSiteUrl('https://muistory.com', '1')).toBe(false);
    expect(isIndexNowEligibleSiteUrl('http://muistory.com')).toBe(false);
    expect(isIndexNowEligibleSiteUrl('https://localhost:3020')).toBe(false);
    expect(isIndexNowEligibleSiteUrl('https://127.0.0.1:3020')).toBe(false);
    expect(isIndexNowEligibleSiteUrl('https://mui-gamebook.meathill.workers.dev')).toBe(false);
  });

  it('buildCatalogIndexNowUrls 构造三语去重且含编码标签的目录 URL 列表', () => {
    const urls = buildCatalogIndexNowUrls('https://muistory.com/', {
      slugs: ['demo-1', 'demo-1', ' '],
      tags: ['冒险', '魔法', '冒险'],
    });

    expect(urls).toEqual([
      'https://muistory.com/',
      'https://muistory.com/games',
      'https://muistory.com/en',
      'https://muistory.com/en/games',
      'https://muistory.com/ja',
      'https://muistory.com/ja/games',
      'https://muistory.com/play/demo-1',
      'https://muistory.com/en/play/demo-1',
      'https://muistory.com/ja/play/demo-1',
      'https://muistory.com/tags/%E5%86%92%E9%99%A9',
      'https://muistory.com/en/tags/%E5%86%92%E9%99%A9',
      'https://muistory.com/ja/tags/%E5%86%92%E9%99%A9',
      'https://muistory.com/tags/%E9%AD%94%E6%B3%95',
      'https://muistory.com/en/tags/%E9%AD%94%E6%B3%95',
      'https://muistory.com/ja/tags/%E9%AD%94%E6%B3%95',
    ]);
  });

  it('submitIndexNow 在主端点返回 200/202 时直接成功并过滤跨域名 URL', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('', { status: 202 }));

    const result = await submitIndexNow(
      ['https://muistory.com/', 'https://muistory.com/', 'https://evil.example.com/x', 'not-a-url'],
      { siteUrl: 'https://muistory.com', fetchImpl: fetchMock },
    );

    expect(result).toEqual({
      ok: true,
      submitted: 1,
      batches: 1,
      endpoint: INDEXNOW_ENDPOINTS[0],
      status: 202,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [endpoint, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(endpoint).toBe(INDEXNOW_ENDPOINTS[0]);
    expect(JSON.parse(String(init.body))).toEqual({
      host: 'muistory.com',
      key: INDEXNOW_KEY,
      keyLocation: `https://muistory.com/${INDEXNOW_KEY}.txt`,
      urlList: ['https://muistory.com/'],
    });
  });

  it('submitIndexNow 在主端点失败时自动回退到 Yandex 端点', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('bad gateway', { status: 502 }))
      .mockResolvedValueOnce(new Response('', { status: 200 }));

    const result = await submitIndexNow(['https://muistory.com/play/demo'], { fetchImpl: fetchMock });

    expect(result).toEqual({
      ok: true,
      submitted: 1,
      batches: 1,
      endpoint: INDEXNOW_ENDPOINTS[1],
      status: 200,
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0][0]).toBe(INDEXNOW_ENDPOINTS[0]);
    expect(fetchMock.mock.calls[1][0]).toBe(INDEXNOW_ENDPOINTS[1]);
  });

  it('submitIndexNow 支持按 batchSize 分批提交', async () => {
    const fetchMock = vi.fn().mockImplementation(async () => new Response('', { status: 200 }));

    const result = await submitIndexNow(
      ['https://muistory.com/a', 'https://muistory.com/b', 'https://muistory.com/c'],
      { batchSize: 2, fetchImpl: fetchMock },
    );

    expect(result.ok).toBe(true);
    expect(result.submitted).toBe(3);
    expect(result.batches).toBe(2);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('submitIndexNow 在所有端点失败时返回 ok: false 而不抛错', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('network timeout'))
      .mockResolvedValueOnce(new Response('forbidden', { status: 403 }));

    const result = await submitIndexNow(['https://muistory.com/play/demo'], { fetchImpl: fetchMock });

    expect(result.ok).toBe(false);
    expect(result.submitted).toBe(0);
    expect(result.error).toContain('network timeout');
    expect(result.error).toContain('HTTP 403');
  });
});
