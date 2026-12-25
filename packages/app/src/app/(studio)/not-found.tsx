import Link from 'next/link';
import { withLocalePrefix } from '@/i18n/config';
import { loadStudioMessages, resolveStudioLocale } from '@/i18n/studio-locale';

export default async function StudioNotFound() {
  const locale = await resolveStudioLocale();
  const studio = await loadStudioMessages(locale);
  const copy = (studio.my.notFound ?? {}) as { title: string; description: string; backHome: string };

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{copy.title}</h1>
        <p className="text-gray-600 mb-6">{copy.description}</p>
        <Link
          href={withLocalePrefix('/', locale)}
          prefetch={false}
          className="inline-flex items-center px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
          {copy.backHome}
        </Link>
      </div>
    </div>
  );
}
