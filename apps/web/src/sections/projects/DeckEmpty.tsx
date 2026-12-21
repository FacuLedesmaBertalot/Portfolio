import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';

interface DeckEmptyProps {
  empty: boolean;
  onClear: () => void;
}

export function DeckEmpty({ empty, onClear }: Readonly<DeckEmptyProps>) {
  const { t } = useTranslation('projects');

  return (
    <div className="mx-auto w-fit space-y-4 rounded-lg border border-line bg-surface p-6 text-center has-[p:empty]:hidden">
      <p aria-live="polite" className="text-ink-muted">
        {empty ? t('empty') : ''}
      </p>
      {empty && (
        <Button variant="secondary" size="sm" onClick={onClear}>
          {t('filters.clear')}
        </Button>
      )}
    </div>
  );
}
