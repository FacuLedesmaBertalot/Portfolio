import type { Localized } from '@portfolio/shared';
import { useCallback } from 'react';
import { useLanguage } from '@/hooks/i18n/useLanguage';

/** Devuelve el texto de un dato `Localized` según el idioma activo. */
export function useLocalized() {
  const language = useLanguage();
  return useCallback(<T>(value: Localized<T>): T => value[language], [language]);
}
