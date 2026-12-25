import { defineRouting } from 'next-intl/routing';
import { defaultLocale, locales } from './config';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  // 禁用按 Accept-Language / NEXT_LOCALE 自动重定向与中间件 Set-Cookie，
  // 避免击穿 Workers Cache 边缘 HTML 缓存或误跳转爬虫与默认中文用户。
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});
