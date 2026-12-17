import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import type { Language } from '@/hooks/i18n/useLanguage';

export function useChangeLanguage() {
  const { i18n } = useTranslation();
  return useCallback(
    (language: Language) => {
      void i18n.changeLanguage(language);
    },
    [i18n],
  );
}
