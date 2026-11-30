import type { NextRequest } from 'next/server';

// better-auth 默认的 session cookie 名；生产 HTTPS 下带 __Secure- 前缀，旧版本曾用连字符分隔。
// 这里只判断 cookie 是否存在：命中就放行，真正的鉴权仍由 API 与 (my)/my/layout 的客户端守卫负责。
// 因此名称过时只会退回原来的客户端跳转，不会放行任何受保护数据（fail-open）。
const SESSION_COOKIE_NAMES = [
  '__Secure-better-auth.session_token',
  'better-auth.session_token',
  'better-auth-session_token',
] as const;

export function isMyPath(pathname: string): boolean {
  return pathname === '/my' || pathname.startsWith('/my/');
}

export function hasSessionCookie(request: NextRequest): boolean {
  return SESSION_COOKIE_NAMES.some((name) => request.cookies.has(name));
}

/**
 * 匿名访问 /my/* 时返回登录页 URL（带原始路径回跳），否则返回 null。
 *
 * 放在 middleware 是为了赶在 SSR 之前跳走：客户端守卫要等 JS 水合、拉完 session 才会跳，
 * 慢网络下用户会先看到「加载中...」，主 CTA 看起来像点了没反应（issue #31）。
 */
export function getSignInRedirectUrl(request: NextRequest): string | null {
  const { pathname, search } = request.nextUrl;
  if (!isMyPath(pathname) || hasSessionCookie(request)) {
    return null;
  }

  const url = new URL('/sign-in', request.url);
  url.searchParams.set('redirect', pathname + search);
  return url.toString();
}
