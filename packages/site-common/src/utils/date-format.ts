import { format, type Locale as DateFnsLocale } from 'date-fns';
import { enUS, ja, zhCN } from 'date-fns/locale';

type DateInput = Date | number | string;
export type FormatLocale = 'zh' | 'en' | 'ja';

const DATE_FNS_LOCALES: Record<FormatLocale, DateFnsLocale> = {
  zh: zhCN,
  en: enUS,
  ja,
};

function toDate(value: DateInput): Date {
  return value instanceof Date ? value : new Date(value);
}

/** 短数字日期，如 2026/7/17（en 为 Jul 17, 2026） */
export function formatDate(value: DateInput, locale: FormatLocale = 'zh'): string {
  const pattern = locale === 'en' ? 'MMM d, yyyy' : 'yyyy/M/d';
  return format(toDate(value), pattern, { locale: DATE_FNS_LOCALES[locale] ?? zhCN });
}

/** 长文字日期，如 2026年7月17日（en 为 July 17, 2026） */
export function formatLongDate(value: DateInput, locale: FormatLocale = 'zh'): string {
  const pattern = locale === 'en' ? 'MMMM d, yyyy' : 'yyyy年M月d日';
  return format(toDate(value), pattern, { locale: DATE_FNS_LOCALES[locale] ?? zhCN });
}

/** 短日期 + 短时间，如 2026/7/17 14:30 */
export function formatDateTime(value: DateInput, locale: FormatLocale = 'zh'): string {
  const pattern = locale === 'en' ? 'MMM d, yyyy HH:mm' : 'yyyy/M/d HH:mm';
  return format(toDate(value), pattern, { locale: DATE_FNS_LOCALES[locale] ?? zhCN });
}

/** 月日 + 时分（不含年份），如 07/17 14:30 */
export function formatShortDateTime(value: DateInput, locale: FormatLocale = 'zh'): string {
  return format(toDate(value), 'MM/dd HH:mm', { locale: DATE_FNS_LOCALES[locale] ?? zhCN });
}
