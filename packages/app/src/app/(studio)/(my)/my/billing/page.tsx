import { Suspense } from 'react';
import { loadStudioMessages, resolveStudioLocale } from '@/i18n/studio-locale';
import BillingClient from './BillingClient';

export const dynamic = 'force-dynamic';

export default async function BillingPage() {
  const locale = await resolveStudioLocale();
  const studio = await loadStudioMessages(locale);
  const loadingText = (studio.my.billing as { loading: string }).loading;

  return (
    <Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-10 text-stone-500">{loadingText}</div>}>
      <BillingClient />
    </Suspense>
  );
}
