import { describe, expect, it } from 'vitest';
import {
  AWESOME_AUTH_VERSION,
  AWESOME_COMMENT_VERSION,
  COMMENT_VENDOR_URLS,
  withRetryParam,
} from '@/lib/comment-vendor';

describe('comment-vendor 同源自托管评论资源辅助', () => {
  it('暴露固定版本的同源静态路径，避免回退第三方 CDN', () => {
    expect(COMMENT_VENDOR_URLS).toEqual({
      auth: `/vendor/awesome-auth/${AWESOME_AUTH_VERSION}/awesome-auth.js`,
      comment: `/vendor/awesome-comment/${AWESOME_COMMENT_VERSION}/awesome-comment.js`,
      css: `/vendor/awesome-comment/${AWESOME_COMMENT_VERSION}/style.css`,
    });
  });

  it('首次加载保持原始路径，重试时附加 retry 参数绕过浏览器失败模块缓存', () => {
    expect(withRetryParam(COMMENT_VENDOR_URLS.comment, 0)).toBe(COMMENT_VENDOR_URLS.comment);
    expect(withRetryParam(COMMENT_VENDOR_URLS.comment, -1)).toBe(COMMENT_VENDOR_URLS.comment);
    expect(withRetryParam(COMMENT_VENDOR_URLS.comment, 2)).toBe(`${COMMENT_VENDOR_URLS.comment}?retry=2`);
  });
});
