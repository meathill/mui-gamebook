import type { MetadataRoute } from 'next';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/', '/sign-in', '/en/sign-in', '/ja/sign-in', '/my/', '/preview/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
