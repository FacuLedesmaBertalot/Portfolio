import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { useChangeLanguage } from '@/hooks/i18n/useChangeLanguage';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { cx } from '@/lib/ui/cx';
import { supportedLanguages } from '@/locales';

export function LanguageSwitcher({ className }: Readonly<{ className?: string }>) {
  const { t } = useTranslation();
  const active = useLanguage();
  const changeLanguage = useChangeLanguage();
  const next = supportedLanguages.find((language) => language !== active) ?? active;

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cx('cursor-pointer text-sm font-semibold', className)}
      aria-label={t('language.toggle')}
      onClick={() => {
        changeLanguage(next);
      }}
    >
      {active.toUpperCase()}
    </Button>
  );
}
