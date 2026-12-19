import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/ui/cx';

interface DeckControlsProps {
  total: number;
  index: number;
  title: string;
  onShow: (index: number) => void;
}

const arrowClasses =
  'absolute top-28 z-20 bg-surface shadow-raised hover:bg-sunken aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-surface aria-disabled:active:scale-100';

export function DeckControls({ total, index, title, onShow }: Readonly<DeckControlsProps>) {
  const { t } = useTranslation('projects');
  const current = index + 1;

  return (
    <>
      <Button
        variant="secondary"
        size="icon"
        aria-label={t('deck.previous')}
        aria-disabled={index === 0}
        className={cx(arrowClasses, 'left-[calc(50%-min(11.5rem,41%))] -translate-x-1/2')}
        onClick={() => {
          onShow(index - 1);
        }}
      >
        <ChevronLeft size={20} aria-hidden />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        aria-label={t('deck.next')}
        aria-disabled={current === total}
        className={cx(arrowClasses, 'right-[calc(50%-min(11.5rem,41%))] translate-x-1/2')}
        onClick={() => {
          onShow(index + 1);
        }}
      >
        <ChevronRight size={20} aria-hidden />
      </Button>
      <p aria-live="polite" className="sr-only">
        {t('deck.status', { current, total, title })}
      </p>
    </>
  );
}
