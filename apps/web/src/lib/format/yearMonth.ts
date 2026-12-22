import type { YearMonth } from '@/data/about/background';

export const LOCALES = { es: 'es-AR', en: 'en-US' } as const;

export function parseYearMonth(date: `${number}-${number}`): YearMonth {
  const [year, month] = date.split('-').map(Number);
  return { year, month };
}

export function toDateTime({ year, month }: YearMonth): string {
  return month ? `${String(year)}-${String(month).padStart(2, '0')}` : String(year);
}

export function formatYearMonth({ year, month }: YearMonth, language: keyof typeof LOCALES) {
  if (!month) return String(year);
  const format = new Intl.DateTimeFormat(LOCALES[language], {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return format.format(Date.UTC(year, month - 1));
}
