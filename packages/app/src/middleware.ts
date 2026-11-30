import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { legacyCatalogRedirect } from '@/lib/catalog-path';
import { getSignInRedirectUrl } from '@/lib/my-auth-guard';

export function middleware(request: NextRequest) {
  // 匿名访问 /my/*：边缘直接 307 到登录页，避免客户端守卫先渲染「加载中...」再跳（issue #31）
  const signInUrl = getSignInRedirectUrl(request);
  if (signInUrl) {
    return NextResponse.redirect(signInUrl);
  }

  const target = legacyCatalogRedirect(request.nextUrl.pathname, {
    page: request.nextUrl.searchParams.get('page'),
    category: request.nextUrl.searchParams.get('category'),
  });

  if (!target || target === request.nextUrl.pathname) {
    if (target === request.nextUrl.pathname && request.nextUrl.search) {
      return NextResponse.redirect(new URL(target, request.url), 308);
    }
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL(target, request.url), 308);
}

export const config = {
  matcher: ['/games', '/blog', '/tags/:path*', '/my/:path*'],
};
