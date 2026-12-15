import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/layout/useTheme';

/** Alterna claro/oscuro. Es un botón de estado: el nombre no cambia, `aria-pressed` sí. */
export function ThemeToggle({ className }: Readonly<{ className?: string }>) {
  const { t } = useTranslation();
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  const Icon = isDark ? Sun : Moon;

  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      aria-label={t('theme.toggle')}
      aria-pressed={isDark}
      onClick={toggle}
    >
      <Icon size={20} aria-hidden />
    </Button>
  );
}
