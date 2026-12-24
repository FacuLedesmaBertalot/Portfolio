import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { useModalDialog } from '@/hooks/ui/useModalDialog';
import { cx } from '@/lib/ui/cx';

const widths = {
  default: 'w-[min(calc(100vw-1.5rem),56rem)]',
  wide: 'max-w-none w-[min(calc(100vw-1.5rem),80rem,calc((100svh-6rem)*16/9))]',
};

interface ModalProps {
  labelledBy: string;
  size?: keyof typeof widths;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ labelledBy, size = 'default', onClose, children }: Readonly<ModalProps>) {
  const { t } = useTranslation();
  const { ref, close, dialogProps } = useModalDialog(onClose);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      data-lenis-prevent
      {...dialogProps}
      className={cx(
        widths[size],
        'm-auto flex max-h-[calc(100svh-1.5rem)] animate-modal-in flex-col overflow-hidden rounded-lg border border-line bg-surface p-0 text-ink shadow-raised backdrop:animate-fade-in backdrop:bg-cloud-950/60 motion-reduce:backdrop:animate-none',
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={close}
        aria-label={t('modal.close')}
        className="absolute top-1 right-1"
      >
        <X size={20} aria-hidden />
      </Button>
      {children}
    </dialog>
  );
}
