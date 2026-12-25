import { HandHeartIcon, ImageIcon, LayoutIcon, LockIcon, PackageIcon, PenIcon } from '@phosphor-icons/react/dist/ssr';
import { Link } from '@/i18n/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { QQ_GROUP_NUMBER } from '@/components/QQGroupInvite';

const highlights = [
  { key: 'focus', Icon: PenIcon },
  { key: 'aiMedia', Icon: ImageIcon },
  { key: 'templates', Icon: LayoutIcon },
  { key: 'private', Icon: LockIcon },
  { key: 'export', Icon: PackageIcon },
  { key: 'openDev', Icon: HandHeartIcon },
];

export default async function HighlightsSection() {
  const t = await getTranslations('home');
  const isZh = (await getLocale()) === 'zh';

  return (
    <section className="py-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">{t('highlights.title')}</h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map(({ key, Icon }) => (
            <div
              key={key}
              className="p-6 bg-white border border-gray-200 rounded-lg">
              <Icon className="w-5 h-5 text-gray-900 mb-3" />
              <h3 className="text-base font-semibold text-gray-900 mb-2">{t(`highlights.${key}.title`)}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t(`highlights.${key}.description`)}</p>
              {key === 'openDev' && (
                <Link
                  href="/open"
                  prefetch={false}
                  className="mt-3 inline-block text-sm font-medium text-orange-600 hover:text-orange-700">
                  {t('highlights.openDev.link')}
                </Link>
              )}
              {key === 'openDev' && isZh && (
                <p className="mt-2 text-sm text-gray-500">
                  也可以{' '}
                  <Link
                    href="/contact#qq"
                    prefetch={false}
                    className="font-medium text-orange-600 hover:text-orange-700">
                    加 QQ 群 {QQ_GROUP_NUMBER}
                  </Link>{' '}
                  直接反馈
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
