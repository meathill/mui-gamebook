'use client';

import { useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { trackClientError } from '@mui-gamebook/site-common/utils';
import Link from 'next/link';
import { isSupportedLocale, withLocalePrefix } from '@/i18n/config';

export default function StudioError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations('my.error');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';
  useEffect(() => {
    console.error('Unhandled studio error:', error);
    trackClientError({
      type: 'react',
      message: error.message || 'Page render error',
      context: error.digest,
    });
  }, [error]);

  const isNextInternal = error.message?.includes('NEXT_REDIRECT') || error.message?.includes('NEXT_NOT_FOUND');
  if (isNextInternal) {
    throw error;
  }

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('title')}</h1>
        <p className="text-gray-600 mb-6">{t('description')}</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
            {t('retry')}
          </button>
          <Link
            href={withLocalePrefix('/', locale)}
            className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            {t('backHome')}
          </Link>
        </div>
        {process.env.NODE_ENV === 'development' && (
          <pre className="mt-6 text-left text-xs bg-gray-100 p-3 rounded overflow-auto max-h-40">{error.message}</pre>
        )}
      </div>
    </div>
  );
}
