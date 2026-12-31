import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { getSessionMock, isAdminUserMock } = vi.hoisted(() => ({
  getSessionMock: vi.fn(),
  isAdminUserMock: vi.fn(),
}));

vi.mock('@/lib/auth-server', () => ({
  getSession: getSessionMock,
}));

vi.mock('@/lib/admin', () => ({
  isAdminUser: isAdminUserMock,
}));

import { hasAdminRequestAccess, isBearerAdmin } from '@/lib/admin-auth';

describe('admin-auth 鉴权辅助', () => {
  const originalAdminPassword = process.env.ADMIN_PASSWORD;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.ADMIN_PASSWORD = '';
  });

  afterEach(() => {
    process.env.ADMIN_PASSWORD = originalAdminPassword ?? '';
  });

  it('isBearerAdmin 匹配 env 或 process.env 中的 ADMIN_PASSWORD 并拒绝空密钥或错误令牌', () => {
    const validReq = new Request('http://localhost/api/admin/usage', {
      headers: { Authorization: 'Bearer top-secret' },
    });
    expect(isBearerAdmin(validReq, { ADMIN_PASSWORD: 'top-secret' })).toBe(true);
    expect(isBearerAdmin(validReq, { ADMIN_PASSWORD: 'other' })).toBe(false);
    expect(isBearerAdmin(validReq, {})).toBe(false);

    process.env.ADMIN_PASSWORD = 'env-fallback-secret';
    const fallbackReq = new Request('http://localhost/api/admin/usage', {
      headers: { Authorization: 'Bearer env-fallback-secret' },
    });
    expect(isBearerAdmin(fallbackReq, {})).toBe(true);
  });

  it('hasAdminRequestAccess 在 Bearer 命中时直接放行，无需查询 session', async () => {
    const req = new Request('http://localhost/api/admin/games/demo', {
      headers: { Authorization: 'Bearer top-secret' },
    });
    await expect(hasAdminRequestAccess(req, { ADMIN_PASSWORD: 'top-secret' })).resolves.toBe(true);
    expect(getSessionMock).not.toHaveBeenCalled();
  });

  it('hasAdminRequestAccess 在无 Bearer 时回退检查管理员 session', async () => {
    const req = new Request('http://localhost/api/admin/games/demo');

    getSessionMock.mockResolvedValueOnce(null);
    await expect(hasAdminRequestAccess(req, { ADMIN_PASSWORD: 'top-secret' })).resolves.toBe(false);

    getSessionMock.mockResolvedValueOnce({ user: { email: 'user@example.com', isAdmin: false } });
    isAdminUserMock.mockReturnValueOnce(false);
    await expect(hasAdminRequestAccess(req, { ADMIN_PASSWORD: 'top-secret' })).resolves.toBe(false);

    getSessionMock.mockResolvedValueOnce({ user: { email: 'admin@example.com', isAdmin: true } });
    isAdminUserMock.mockReturnValueOnce(true);
    await expect(hasAdminRequestAccess(req, { ADMIN_PASSWORD: 'top-secret' })).resolves.toBe(true);
  });
});
