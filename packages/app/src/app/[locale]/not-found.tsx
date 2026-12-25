import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function LocaleNotFound() {
  const t = await getTranslations('errors');
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('notFound')}</h1>
        <p className="text-gray-600 mb-6">{t('notFoundDescription')}</p>
        <Link
          href="/"
          prefetch={false}
          className="inline-flex items-center px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
          {t('backHome')}
        </Link>
      </div>
    </div>
  );
}
