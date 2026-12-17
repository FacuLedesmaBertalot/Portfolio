import { useTranslation } from 'react-i18next';
import type { BackgroundEntry, YearMonth } from '@/data/about/background';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { formatYearMonth, toDateTime } from '@/lib/format/yearMonth';

function Moment({ value }: Readonly<{ value: YearMonth }>) {
  const language = useLanguage();
  return <time dateTime={toDateTime(value)}>{formatYearMonth(value, language)}</time>;
}

type EntryMetaProps = Pick<BackgroundEntry, 'organization' | 'start' | 'end'>;

export function EntryMeta({ organization, start, end }: Readonly<EntryMetaProps>) {
  const { t } = useTranslation('about');

  return (
    <>
      <p className="mt-1 text-ink">{organization}</p>
      <p className="text-sm text-ink-muted">
        <Moment value={start} />
        {' – '}
        {end === 'present' ? t('present') : <Moment value={end} />}
      </p>
    </>
  );
}
