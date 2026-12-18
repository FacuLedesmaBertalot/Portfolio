import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ButtonLink } from '@/components/ui/ButtonLink';
import type { ButtonStyleProps } from '@/lib/ui/buttonStyles';
import { cv } from '@/data/site/cv';
import { useLocalized } from '@/hooks/i18n/useLocalized';

interface DownloadCvButtonProps extends ButtonStyleProps {
  className?: string;
  onNavigate?: () => void;
}

export function DownloadCvButton({
  variant = 'accent',
  size,
  className,
  onNavigate,
}: Readonly<DownloadCvButtonProps>) {
  const { t } = useTranslation();
  const localized = useLocalized();

  if (!cv.available) return null;

  return (
    <ButtonLink
      href={localized(cv.files)}
      download
      variant={variant}
      size={size}
      className={className}
      onClick={onNavigate}
    >
      <Download size={18} aria-hidden />
      {t('cv.download')}
    </ButtonLink>
  );
}
