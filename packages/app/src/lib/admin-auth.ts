import { isAdminUser } from '@/lib/admin';

// 校验脚本/Agent 通道的 Authorization: Bearer <ADMIN_PASSWORD>
export function isBearerAdmin(req: Request, env?: { ADMIN_PASSWORD?: string }): boolean {
  const secret = env?.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD;
  const authHeader = req.headers.get('Authorization');
  return Boolean(secret && authHeader === `Bearer ${secret}`);
}

// 双通道管理员访问校验：ADMIN_PASSWORD Bearer（脚本通道）或 root / 内容管理员 session（后台通道）
export async function hasAdminRequestAccess(req: Request, env?: { ADMIN_PASSWORD?: string }): Promise<boolean> {
  if (isBearerAdmin(req, env)) {
    return true;
  }
  const { getSession } = await import('@/lib/auth-server');
  const session = await getSession();
  return Boolean(session?.user?.email && isAdminUser(session.user));
}
