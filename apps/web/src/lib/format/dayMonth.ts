import { LOCALES } from '@/lib/format/yearMonth';

export function formatDayMonth(date: Date, language: keyof typeof LOCALES): string {
  return new Intl.DateTimeFormat(LOCALES[language], { day: 'numeric', month: 'short' }).format(
    date,
  );
}
