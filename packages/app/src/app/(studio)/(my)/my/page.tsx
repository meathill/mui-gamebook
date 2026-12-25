'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

export default function MyPage() {
  const t = useTranslations('my');
  const router = useRouter();

  useEffect(() => {
    router.replace('/my/dashboard');
  }, [router]);

  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-gray-500">{t('redirectingToDashboard')}</div>
    </div>
  );
}
