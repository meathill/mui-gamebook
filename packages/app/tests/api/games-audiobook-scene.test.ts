import { beforeEach, describe, expect, it, vi } from 'vitest';

const bucket = {
  get: vi.fn(),
};

vi.mock('@opennextjs/cloudflare', () => ({
  getCloudflareContext: vi.fn(() => ({ env: { ASSETS_BUCKET: bucket } })),
}));

import { GET } from '@/app/api/games/[slug]/audiobook/[sceneId]/route';

function makeParams(slug = 'test-game', sceneId = 'start') {
  return { params: Promise.resolve({ slug, sceneId }) };
}

describe('GET /api/games/[slug]/audiobook/[sceneId]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('场景既没有 scenes JSON 也没有 manifest chapter 时返回 404', async () => {
    bucket.get.mockResolvedValue(null);

    const res = await GET(new Request('http://localhost'), makeParams());

    expect(res.status).toBe(404);
    expect(bucket.get).toHaveBeenCalledWith('audiobook/test-game/scenes/start.json');
    expect(bucket.get).toHaveBeenCalledWith('audiobook/test-game/manifest.json');
  });

  it('旧格式 clips[] 自动归一化为 schemaVersion 3 cues[] 并带公共缓存头', async () => {
    const legacy = {
      sceneId: 'start',
      clips: [
        {
          speaker: 'narrator',
          voice: 'mimo_default',
          text: '你好',
          url: 'https://cdn.x.com/a.wav',
          mimeType: 'audio/wav',
        },
      ],
    };
    bucket.get.mockResolvedValueOnce({ json: vi.fn().mockResolvedValue(legacy) });

    const res = await GET(new Request('http://localhost'), makeParams());

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      schemaVersion: 3,
      sceneId: 'start',
      cues: legacy.clips,
    });
    expect(res.headers.get('Cache-Control')).toBe('public, max-age=60');
  });

  it('scenes JSON 不存在时回退读取 manifest.json 的对应章节', async () => {
    const chapter = {
      sceneId: 'start',
      url: 'https://cdn.x.com/audiobook/test-game/chapters/start.mp3',
      mimeType: 'audio/mpeg',
      durationMs: 1200,
      cues: [
        {
          nodeIndex: 0,
          nodeType: 'text',
          speaker: 'narrator',
          voice: 'mimo_default',
          text: '开场。',
          startMs: 0,
          endMs: 1200,
        },
      ],
    };
    bucket.get.mockImplementation(async (key: string) => {
      if (key.endsWith('manifest.json')) {
        return { json: vi.fn().mockResolvedValue({ chapters: { start: chapter } }) };
      }
      return null;
    });

    const res = await GET(new Request('http://localhost'), makeParams());

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ schemaVersion: 3, ...chapter });
  });

  it('R2 bucket 未配置时返回 500', async () => {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    (getCloudflareContext as ReturnType<typeof vi.fn>).mockReturnValueOnce({ env: {} });

    const res = await GET(new Request('http://localhost'), makeParams());

    expect(res.status).toBe(500);
  });
});
