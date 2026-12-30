// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PUT } from '@/app/api/cms/author/route';
import { saveAuthor } from '@/lib/authors';
import { revalidateAuthor } from '@/lib/public-cache';

const { session, put, output } = vi.hoisted(() => ({ session: vi.fn(), put: vi.fn(), output: vi.fn() }));
vi.mock('@/lib/auth-server', () => ({ getSession: session }));
vi.mock('@/lib/public-cache', () => ({ revalidateAuthor: vi.fn() }));
vi.mock('@/lib/authors', () => ({ saveAuthor: vi.fn(), getAuthorForOwner: vi.fn(async () => ({ code: 'abc' })) }));
vi.mock('@opennextjs/cloudflare', () => ({
  getCloudflareContext: () => ({
    env: {
      DB: {},
      ASSETS_PUBLIC_DOMAIN: 'https://cdn.example.org',
      ASSETS_BUCKET: { put },
      IMAGES: { input: () => ({ transform: () => ({ output }) }) },
    },
  }),
}));
function request(image?: File, links: string[] = []) {
  const body = new FormData();
  body.set(
    'profile',
    JSON.stringify({
      name: '作者甲',
      bio: '介绍',
      links,
      ownerId: 'victim',
      code: 'override',
      avatar: 'https://evil.com',
    }),
  );
  if (image) body.set('avatar', image);
  return new Request('https://example.org/api/cms/author', { method: 'PUT', body });
}

describe('保存作者资料', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    session.mockResolvedValue({ user: { id: 'me' } });
  });
  it('拒绝未登录请求和非法外链', async () => {
    session.mockResolvedValueOnce(null);
    expect((await PUT(request())).status).toBe(401);
    expect((await PUT(request(undefined, ['javascript:alert(1)']))).status).toBe(400);
    expect(saveAuthor).not.toHaveBeenCalled();
  });
  it('只使用当前会话账号，忽略伪造的头像路径和短码', async () => {
    expect((await PUT(request())).status).toBe(200);
    expect(saveAuthor).toHaveBeenCalledWith({}, 'me', { name: '作者甲', bio: '介绍', links: [] }, undefined);
    expect(revalidateAuthor).toHaveBeenCalledWith('me', true);
  });
  it('拒绝伪造格式、超限文件和解码失败的图片', async () => {
    for (const image of [
      new File(['a'], 'a.png', { type: 'image/png' }),
      new File([new Uint8Array(2097153)], 'a.jpg', { type: 'image/jpeg' }),
      new File([new Uint8Array([255, 216, 255])], 'a.jpg', { type: 'image/jpeg' }),
    ]) {
      output.mockRejectedValueOnce(new Error('invalid image'));
      expect((await PUT(request(image))).status).toBe(400);
    }
    expect(put).not.toHaveBeenCalled();
    expect(saveAuthor).not.toHaveBeenCalled();
  });
  it('头像按服务端生成的新文件名保存', async () => {
    output.mockReset().mockResolvedValue({ response: () => new Response('webp') });
    const res = await PUT(
      request(new File([new Uint8Array([255, 216, 255, 0])], 'client.jpg', { type: 'image/jpeg' })),
    );
    expect(res.status).toBe(200);
    expect(put).toHaveBeenCalledWith(
      expect.stringMatching(/^avatars\/[a-f0-9-]+\.webp$/),
      expect.any(ArrayBuffer),
      expect.anything(),
    );
  });
});
