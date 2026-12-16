import { useTranslation } from 'react-i18next';
import type { BackgroundEntry, YearMonth } from '@/data/about/background';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { formatYearMonth, toDateTime } from '@/lib/format/yearMonth';

function Moment({ value }: Readonly<{ value: YearMonth }>) {
  const language = useLanguage();
  return <time dateTime={toDateTime(value)}>{formatYearMonth(value, language)}</time>;
}

export function BackgroundItem({ entry }: Readonly<{ entry: BackgroundEntry }>) {
  const { t } = useTranslation('about');
  const localize = useLocalized();
  const { title, organization, start, end, highlights } = entry;

  return (
    <li className="border-t border-line pt-4">
      <h4 className="text-xl font-semibold text-ink">{localize(title)}</h4>
      <p className="mt-1 text-ink">{organization}</p>
      <p className="text-sm text-ink-muted">
        <Moment value={start} />
        {' – '}
        {end === 'present' ? t('present') : <Moment value={end} />}
      </p>
      {highlights && (
        <ul className="mt-3 max-w-[65ch] list-disc space-y-2 pl-5 text-ink-muted marker:text-link">
          {localize(highlights).map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </li>
  );
}
