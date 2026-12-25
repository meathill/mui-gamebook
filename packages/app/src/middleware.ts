import createMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { routing } from '@/i18n/routing';
import { legacyCatalogRedirect } from '@/lib/catalog-path';
import { getSignInRedirectUrl, isMyPath } from '@/lib/my-auth-guard';

const intlMiddleware = createMiddleware(routing);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // /my/* 不走多语言前缀：匿名访问边缘直接 307 到登录页（issue #31），已带 cookie 直接放行
  if (isMyPath(pathname)) {
    const signInUrl = getSignInRedirectUrl(request);
    if (signInUrl) {
      return NextResponse.redirect(signInUrl);
    }
    return NextResponse.next();
  }

  const target = legacyCatalogRedirect(pathname, {
    page: request.nextUrl.searchParams.get('page'),
    category: request.nextUrl.searchParams.get('category'),
  });

  if (target && target !== pathname) {
    return NextResponse.redirect(new URL(target, request.url), 308);
  }
  if (target === pathname && request.nextUrl.search) {
    return NextResponse.redirect(new URL(target, request.url), 308);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/my/:path*', '/((?!api|admin|preview|media-assistance|_next|_vercel|.*\\..*).*)'],
};
