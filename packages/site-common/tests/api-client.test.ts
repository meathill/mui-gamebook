import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createApiClient } from '../src/api/client';

describe('site-common createApiClient', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('getGames 正常返回游戏列表并透传 revalidate 配置', async () => {
    const games = [{ id: 1, slug: 'demo', title: '示例' }];
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ games }),
    });

    const client = createApiClient({ baseUrl: 'https://muistory.com', revalidate: 120 });
    await expect(client.getGames()).resolves.toEqual(games);
    expect(fetchMock).toHaveBeenCalledWith('https://muistory.com/api/games', {
      next: { revalidate: 120 },
    });
  });

  it('getGames 在 HTTP 非 200、缺字段或网络异常时安全回退空数组', async () => {
    const client = createApiClient({ baseUrl: 'https://muistory.com' });

    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    await expect(client.getGames()).resolves.toEqual([]);

    fetchMock.mockResolvedValueOnce({ ok: true, json: async () => ({}) });
    await expect(client.getGames()).resolves.toEqual([]);

    fetchMock.mockRejectedValueOnce(new Error('network down'));
    await expect(client.getGames()).resolves.toEqual([]);
  });

  it('getGame 与 getPlayableGame 在成功时返回数据，404 或异常时返回 null', async () => {
    const client = createApiClient({ baseUrl: 'https://muistory.com' });

    fetchMock.mockResolvedValueOnce({ ok: true, json: async () => ({ id: 2, slug: 'hp' }) });
    await expect(client.getGame('hp')).resolves.toEqual({ id: 2, slug: 'hp' });

    fetchMock.mockResolvedValueOnce({ ok: false, status: 404 });
    await expect(client.getGame('missing')).resolves.toBeNull();

    fetchMock.mockRejectedValueOnce(new Error('timeout'));
    await expect(client.getGame('boom')).resolves.toBeNull();

    fetchMock.mockResolvedValueOnce({ ok: true, json: async () => ({ title: '可玩数据', scenes: {} }) });
    await expect(client.getPlayableGame('hp')).resolves.toEqual({ title: '可玩数据', scenes: {} });

    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    await expect(client.getPlayableGame('hp')).resolves.toBeNull();

    fetchMock.mockRejectedValueOnce(new Error('offline'));
    await expect(client.getPlayableGame('hp')).resolves.toBeNull();
  });
});
