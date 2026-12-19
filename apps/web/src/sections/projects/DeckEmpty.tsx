import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';

interface DeckEmptyProps {
  empty: boolean;
  onClear: () => void;
}

export function DeckEmpty({ empty, onClear }: Readonly<DeckEmptyProps>) {
  const { t } = useTranslation('projects');

  return (
    <>
      <p aria-live="polite" className="text-center text-ink-muted empty:hidden">
        {empty ? t('empty') : ''}
      </p>
      {empty && (
        <div className="text-center">
          <Button variant="secondary" size="sm" onClick={onClear}>
            {t('filters.clear')}
          </Button>
        </div>
      )}
    </>
  );
}
