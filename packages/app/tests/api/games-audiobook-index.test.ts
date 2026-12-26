import { beforeEach, describe, expect, it, vi } from 'vitest';

const bucket = {
  get: vi.fn(),
  list: vi.fn(),
};

vi.mock('@opennextjs/cloudflare', () => ({
  getCloudflareContext: vi.fn(() => ({ env: { ASSETS_BUCKET: bucket } })),
}));

import { GET } from '@/app/api/games/[slug]/audiobook/route';

function makeParams(slug = 'test-game') {
  return { params: Promise.resolve({ slug }) };
}

describe('GET /api/games/[slug]/audiobook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('存在 manifest.json 时直接返回章节 ID 与时长', async () => {
    bucket.get.mockResolvedValue({
      json: vi.fn().mockResolvedValue({
        chapters: {
          start: { durationMs: 3000 },
          end: { durationMs: 1500 },
        },
      }),
    });

    const res = await GET(new Request('http://localhost'), makeParams('amulet'));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      slug: 'amulet',
      hasAudiobook: true,
      availableSceneIds: ['start', 'end'],
      chapterDurations: { start: 3000, end: 1500 },
    });
    expect(bucket.list).not.toHaveBeenCalled();
  });

  it('无 manifest.json 时分页枚举 scenes/ 目录', async () => {
    bucket.get.mockResolvedValue(null);
    bucket.list
      .mockResolvedValueOnce({
        objects: [{ key: 'audiobook/test-game/scenes/start.json' }],
        truncated: true,
        cursor: 'c1',
      })
      .mockResolvedValueOnce({
        objects: [
          { key: 'audiobook/test-game/scenes/chapter2.json' },
          { key: 'audiobook/test-game/scenes/ignored.txt' },
        ],
        truncated: false,
      });

    const res = await GET(new Request('http://localhost'), makeParams());

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      slug: 'test-game',
      hasAudiobook: true,
      availableSceneIds: ['start', 'chapter2'],
      chapterDurations: {},
    });
  });

  it('无任何有声书数据时返回 hasAudiobook: false', async () => {
    bucket.get.mockResolvedValue(null);
    bucket.list.mockResolvedValue({ objects: [], truncated: false });

    const res = await GET(new Request('http://localhost'), makeParams('empty-game'));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      slug: 'empty-game',
      hasAudiobook: false,
      availableSceneIds: [],
      chapterDurations: {},
    });
  });

  it('R2 bucket 未配置时返回 500', async () => {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    (getCloudflareContext as ReturnType<typeof vi.fn>).mockReturnValueOnce({ env: {} });

    const res = await GET(new Request('http://localhost'), makeParams());

    expect(res.status).toBe(500);
  });
});
