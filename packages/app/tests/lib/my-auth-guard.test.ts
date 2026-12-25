import { describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('next-intl/middleware', () => ({
  default: () => () => new Response(null, { status: 200, headers: { 'x-middleware-next': '1' } }),
}));

import { getSignInRedirectUrl, hasSessionCookie, isMyPath } from '@/lib/my-auth-guard';
import { middleware } from '@/middleware';

function makeRequest(path: string, cookie?: string): NextRequest {
  return new NextRequest(`http://localhost${path}`, cookie ? { headers: { cookie } } : undefined);
}

describe('isMyPath', () => {
  it('只匹配 /my 及其子路径', () => {
    expect(isMyPath('/my')).toBe(true);
    expect(isMyPath('/my/dashboard')).toBe(true);
    expect(isMyPath('/my/edit/284')).toBe(true);
    expect(isMyPath('/myth')).toBe(false);
    expect(isMyPath('/games')).toBe(false);
    expect(isMyPath('/')).toBe(false);
  });
});

describe('hasSessionCookie', () => {
  it('识别 better-auth 的普通与 __Secure- 两种 cookie 名', () => {
    expect(hasSessionCookie(makeRequest('/my/dashboard', 'better-auth.session_token=token'))).toBe(true);
    expect(hasSessionCookie(makeRequest('/my/dashboard', '__Secure-better-auth.session_token=token'))).toBe(true);
    expect(hasSessionCookie(makeRequest('/my/dashboard', 'other=1'))).toBe(false);
    expect(hasSessionCookie(makeRequest('/my/dashboard'))).toBe(false);
  });
});

describe('getSignInRedirectUrl', () => {
  it('匿名访问 /my 子路径时带 redirect 参数跳登录', () => {
    const url = getSignInRedirectUrl(makeRequest('/my/dashboard'));
    expect(url).toBe('http://localhost/sign-in?redirect=%2Fmy%2Fdashboard');
  });

  it('保留原始 query', () => {
    const url = getSignInRedirectUrl(makeRequest('/my/dashboard?tab=games'));
    expect(url).toBe('http://localhost/sign-in?redirect=%2Fmy%2Fdashboard%3Ftab%3Dgames');
  });

  it('有 session cookie 时不跳转', () => {
    expect(getSignInRedirectUrl(makeRequest('/my/dashboard', 'better-auth.session_token=token'))).toBeNull();
  });

  it('非 /my 路径不跳转', () => {
    expect(getSignInRedirectUrl(makeRequest('/games'))).toBeNull();
    expect(getSignInRedirectUrl(makeRequest('/myth'))).toBeNull();
  });
});

describe('middleware', () => {
  it('匿名访问 /my/dashboard 直接 307 到登录页', () => {
    const response = middleware(makeRequest('/my/dashboard'));
    expect(response.status).toBe(307);
    expect(response.headers.get('location')).toBe('http://localhost/sign-in?redirect=%2Fmy%2Fdashboard');
  });

  it('带 session cookie 放行，不重定向', () => {
    const response = middleware(makeRequest('/my/dashboard', 'better-auth.session_token=token'));
    expect(response.status).not.toBe(307);
    expect(response.headers.get('x-middleware-next')).toBe('1');
  });

  it('不改变既有 /games 历史参数重定向', () => {
    const response = middleware(makeRequest('/games?page=2'));
    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe('http://localhost/games/p/2');
  });
});
