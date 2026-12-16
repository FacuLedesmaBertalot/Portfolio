import { useTranslation } from 'react-i18next';
import { defaultLanguage, supportedLanguages } from '@/locales';

export type Language = (typeof supportedLanguages)[number];

/** El idioma activo, ya reducido a uno de los que el sitio soporta (`en-US` → `en`). */
export function useLanguage(): Language {
  const { i18n } = useTranslation();
  return (
    supportedLanguages.find((language) => language === i18n.resolvedLanguage) ?? defaultLanguage
  );
}
