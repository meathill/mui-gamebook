import { describe, expect, it } from 'vitest';
import { getSafeRedirect } from '@/lib/sign-in-redirect';

describe('getSafeRedirect', () => {
  it('合法的站内路径原样返回', () => {
    expect(getSafeRedirect('?redirect=%2Fplay%2Fabc')).toBe('/play/abc');
  });

  it('缺失时落到控制面板（登录的目的就是进产品，不回首页）', () => {
    expect(getSafeRedirect('')).toBe('/my/dashboard');
  });

  it('站外地址回退默认落地页（防开放重定向）', () => {
    expect(getSafeRedirect('?redirect=https%3A%2F%2Fevil.com')).toBe('/my/dashboard');
    expect(getSafeRedirect('?redirect=%2F%2Fevil.com')).toBe('/my/dashboard');
  });

  it('反斜杠会被浏览器归一化成 //，必须拒绝', () => {
    expect(getSafeRedirect('?redirect=%2F%5Cevil.com')).toBe('/my/dashboard');
  });
});
