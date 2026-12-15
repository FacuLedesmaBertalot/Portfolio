import { useTranslation } from 'react-i18next';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

export function SkipLink() {
  const { t } = useTranslation();

  return (
    <a
      href="#main"
      className={cx(
        'sr-only rounded-md bg-primary font-medium text-on-primary focus:not-sr-only focus:fixed ' +
          'focus:left-4 focus:top-4 focus:z-50 focus:px-4 focus:py-2',
        focusRing,
      )}
    >
      {t('skipToContent')}
    </a>
  );
}
