import { beforeEach, describe, expect, it, vi } from 'vitest';

const { getCloudflareContextMock, drizzleMock, getSessionMock, isAdminUserMock, moderateGameContentMock } = vi.hoisted(
  () => ({
    getCloudflareContextMock: vi.fn(),
    drizzleMock: vi.fn(),
    getSessionMock: vi.fn(),
    isAdminUserMock: vi.fn(),
    moderateGameContentMock: vi.fn(),
  }),
);

vi.mock('@opennextjs/cloudflare', () => ({
  getCloudflareContext: getCloudflareContextMock,
}));

vi.mock('drizzle-orm/d1', () => ({
  drizzle: drizzleMock,
}));

vi.mock('@/lib/auth-server', () => ({
  getSession: getSessionMock,
}));

vi.mock('@/lib/admin', () => ({
  isAdminUser: isAdminUserMock,
}));

vi.mock('@/lib/content-moderation', () => ({
  moderateGameContent: moderateGameContentMock,
}));

import { POST } from '@/app/api/admin/games/[slug]/moderate/route';

function mockDbSelectSequence(results: unknown[]) {
  let index = 0;
  drizzleMock.mockReturnValue({
    select: vi.fn(() => ({
      from: vi.fn(() => ({
        where: vi.fn(() => ({
          get: vi.fn(async () => results[index++]),
        })),
      })),
    })),
  });
}

describe('POST /api/admin/games/[slug]/moderate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getCloudflareContextMock.mockReturnValue({
      env: { ADMIN_PASSWORD: 'admin-secret', DB: {} },
    });
    getSessionMock.mockResolvedValue(null);
    isAdminUserMock.mockReturnValue(false);
  });

  it('未带 Bearer 且无管理员会话时返回 401', async () => {
    const res = await POST(new Request('http://localhost/api/admin/games/demo/moderate', { method: 'POST' }), {
      params: Promise.resolve({ slug: 'demo' }),
    });
    expect(res.status).toBe(401);
  });

  it('支持 ADMIN_PASSWORD Bearer 通道，作品不存在时返回 404', async () => {
    mockDbSelectSequence([undefined]);
    const res = await POST(
      new Request('http://localhost/api/admin/games/missing/moderate', {
        method: 'POST',
        headers: { Authorization: 'Bearer admin-secret' },
      }),
      { params: Promise.resolve({ slug: 'missing' }) },
    );
    expect(res.status).toBe(404);
  });

  it('支持后台管理员 session 通道并返回审查通过/拦截结论', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    getSessionMock.mockResolvedValue({ user: { email: 'admin@muistory.com', isAdmin: true } });
    isAdminUserMock.mockReturnValue(true);

    mockDbSelectSequence([
      { id: 7, slug: 'clean-story', title: '冒险记', description: '简介', backgroundStory: '背景' },
      { content: '# start\n你好' },
    ]);
    moderateGameContentMock.mockResolvedValueOnce({ pass: true, source: 'llm' });

    const passRes = await POST(
      new Request('http://localhost/api/admin/games/clean-story/moderate', { method: 'POST' }),
      {
        params: Promise.resolve({ slug: 'clean-story' }),
      },
    );
    expect(passRes.status).toBe(200);
    await expect(passRes.json()).resolves.toEqual({
      slug: 'clean-story',
      pass: true,
      source: 'llm',
      reason: null,
    });

    mockDbSelectSequence([
      { id: 8, slug: 'bad-story', title: '违规', description: null, backgroundStory: null },
      undefined,
    ]);
    moderateGameContentMock.mockResolvedValueOnce({ pass: false, source: 'keyword', reason: '命中违禁词' });

    const failRes = await POST(new Request('http://localhost/api/admin/games/bad-story/moderate', { method: 'POST' }), {
      params: Promise.resolve({ slug: 'bad-story' }),
    });
    expect(failRes.status).toBe(200);
    await expect(failRes.json()).resolves.toEqual({
      slug: 'bad-story',
      pass: false,
      source: 'keyword',
      reason: '命中违禁词',
    });
    expect(moderateGameContentMock).toHaveBeenLastCalledWith({
      title: '违规',
      description: null,
      backgroundStory: null,
      content: '',
    });
    expect(warnSpy).toHaveBeenCalledOnce();
    warnSpy.mockRestore();
  });
});
