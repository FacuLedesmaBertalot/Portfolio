import { useTranslation } from 'react-i18next';
import { defaultLanguage, supportedLanguages, type Language } from '@/locales';

export type { Language };

/** El idioma activo, ya reducido a uno de los que el sitio soporta (`en-US` → `en`). */
export function useLanguage(): Language {
  const { i18n } = useTranslation();
  return (
    supportedLanguages.find((language) => language === i18n.resolvedLanguage) ?? defaultLanguage
  );
}
