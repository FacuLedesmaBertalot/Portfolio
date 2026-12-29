import { useTranslation } from 'react-i18next';
import { ALL_ISSUERS } from '@/lib/certificates/certificateList';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

interface CertificateFiltersProps {
  issuers: readonly string[];
  issuer: string;
  onChange: (issuer: string) => void;
}

const chipClasses =
  'min-h-10 pointer-coarse:min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium ' +
  'transition-[background-color,color,scale] duration-150 ease-out-expo active:scale-[0.97]';

export function CertificateFilters({
  issuers,
  issuer,
  onChange,
}: Readonly<CertificateFiltersProps>) {
  const { t } = useTranslation('certificates');

  return (
    <div role="group" aria-label={t('filters.label')} className="flex flex-wrap gap-2">
      {[ALL_ISSUERS, ...issuers].map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={issuer === option}
          onClick={() => {
            onChange(option);
          }}
          className={cx(
            chipClasses,
            issuer === option
              ? 'bg-primary text-on-primary'
              : 'bg-sunken text-ink-muted hover:text-ink',
            focusRing,
          )}
        >
          {option === ALL_ISSUERS ? t('filters.all') : option}
        </button>
      ))}
    </div>
  );
}
