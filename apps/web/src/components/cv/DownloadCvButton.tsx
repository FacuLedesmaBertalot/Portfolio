import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CvTextLink } from '@/components/cv/CvTextLink';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { cv } from '@/data/site/cv';
import { useLocalized } from '@/hooks/i18n/useLocalized';

export type CvButtonVariant = 'soft' | 'outline' | 'icon' | 'link';

interface DownloadCvButtonProps {
  variant?: CvButtonVariant;
  className?: string;
  onNavigate?: () => void;
}

export function DownloadCvButton({
  variant = 'outline',
  className,
  onNavigate,
}: Readonly<DownloadCvButtonProps>) {
  const { t } = useTranslation();
  const localized = useLocalized();

  if (!cv.available) return null;

  const link = { href: localized(cv.files), download: true, onClick: onNavigate, className };
  const label = t('cv.download');

  switch (variant) {
    case 'icon':
      return (
        <ButtonLink {...link} variant="ghost" size="icon" aria-label={label} title={label}>
          <Download size={20} aria-hidden />
        </ButtonLink>
      );
    case 'link':
      return <CvTextLink {...link} label={label} />;
    case 'soft':
      return (
        <ButtonLink {...link} variant="soft">
          <Download size={18} aria-hidden className="text-link" />
          {label}
        </ButtonLink>
      );
    case 'outline':
      return (
        <ButtonLink {...link} variant="secondary">
          <Download size={18} aria-hidden />
          {label}
        </ButtonLink>
      );
  }
}
