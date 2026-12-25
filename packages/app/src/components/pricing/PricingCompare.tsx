import { Fragment } from 'react';
import { CheckIcon, MinusIcon, XIcon } from '@phosphor-icons/react/dist/ssr';
import { getTranslations } from 'next-intl/server';
import type { CompareCell } from '@/lib/pricing-content';

function Cell({ value, labels }: { value: CompareCell; labels: { included: string; excluded: string; none: string } }) {
  if (value === true)
    return (
      <CheckIcon
        className="w-5 h-5 text-emerald-600 mx-auto"
        aria-label={labels.included}
      />
    );
  if (value === false)
    return (
      <XIcon
        className="w-5 h-5 text-stone-300 mx-auto"
        aria-label={labels.excluded}
      />
    );
  if (value === '—')
    return (
      <MinusIcon
        className="w-5 h-5 text-stone-300 mx-auto"
        aria-label={labels.none}
      />
    );
  return <span className="text-sm text-stone-700">{value}</span>;
}

export default async function PricingCompare() {
  const t = await getTranslations('pricing.compare');
  const labels = {
    included: t('included'),
    excluded: t('excluded'),
    none: t('none'),
  };

  const rows: Array<{
    group: string;
    feature: string;
    free: CompareCell;
    basic: CompareCell;
    pro: CompareCell;
  }> = [
    {
      group: t('groups.compute'),
      feature: t('rows.tokens'),
      free: t('values.dailyQuota'),
      basic: '1,000,000',
      pro: '2,000,000',
    },
    {
      group: t('groups.compute'),
      feature: t('rows.reset'),
      free: t('values.daily'),
      basic: t('values.monthlyCycle'),
      pro: t('values.monthlyCycle'),
    },
    {
      group: t('groups.compute'),
      feature: t('rows.yearlyDiscount'),
      free: '—',
      basic: t('values.yearly17'),
      pro: t('values.yearly17'),
    },
    { group: t('groups.creation'), feature: t('rows.markdown'), free: true, basic: true, pro: true },
    { group: t('groups.creation'), feature: t('rows.textAi'), free: true, basic: true, pro: true },
    { group: t('groups.creation'), feature: t('rows.image'), free: false, basic: true, pro: true },
    { group: t('groups.creation'), feature: t('rows.tts'), free: false, basic: true, pro: true },
    { group: t('groups.creation'), feature: t('rows.audio'), free: false, basic: true, pro: true },
    { group: t('groups.creation'), feature: t('rows.video'), free: false, basic: false, pro: true },
    {
      group: t('groups.creation'),
      feature: t('rows.batch'),
      free: t('values.limited'),
      basic: t('values.ample'),
      pro: t('values.mostAmple'),
    },
    { group: t('groups.publish'), feature: t('rows.webPublish'), free: true, basic: true, pro: true },
    { group: t('groups.publish'), feature: t('rows.ogShare'), free: true, basic: true, pro: true },
    { group: t('groups.publish'), feature: t('rows.apiKey'), free: true, basic: true, pro: true },
    { group: t('groups.support'), feature: t('rows.community'), free: true, basic: true, pro: true },
    { group: t('groups.support'), feature: t('rows.priority'), free: false, basic: true, pro: true },
  ];

  const groups = Array.from(new Set(rows.map((row) => row.group)));

  return (
    <section
      className="max-w-6xl mx-auto px-4 pb-16"
      aria-labelledby="compare-title">
      <div className="text-center mb-8">
        <h2
          id="compare-title"
          className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-2">
          {t('title')}
        </h2>
        <p className="text-stone-600">{t('subtitle')}</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50">
              <th
                scope="col"
                className="px-4 py-3 text-sm font-semibold text-stone-700">
                {t('colFeature')}
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-center text-sm font-semibold text-stone-700">
                {t('colFree')}
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-center text-sm font-semibold text-stone-700">
                {t('colBasic')}
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-center text-sm font-semibold text-orange-700 bg-orange-50/50">
                {t('colPro')}
              </th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <Fragment key={group}>
                <tr className="bg-stone-50">
                  <td
                    colSpan={4}
                    className="px-4 py-2 text-xs font-bold uppercase tracking-wide text-stone-500">
                    {group}
                  </td>
                </tr>
                {rows
                  .filter((row) => row.group === group)
                  .map((row) => (
                    <tr
                      key={row.feature}
                      className="border-b border-stone-100 last:border-b-0">
                      <th
                        scope="row"
                        className="px-4 py-3 text-left text-sm font-medium text-stone-800">
                        {row.feature}
                      </th>
                      <td className="px-4 py-3 text-center">
                        <Cell
                          value={row.free}
                          labels={labels}
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Cell
                          value={row.basic}
                          labels={labels}
                        />
                      </td>
                      <td className="px-4 py-3 text-center bg-orange-50/40">
                        <Cell
                          value={row.pro}
                          labels={labels}
                        />
                      </td>
                    </tr>
                  ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
