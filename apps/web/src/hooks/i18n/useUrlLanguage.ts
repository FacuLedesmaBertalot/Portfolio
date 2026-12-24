import { useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { Language } from '@/locales';

export function useUrlLanguage(language: Language | undefined) {
  const { i18n } = useTranslation();

  useLayoutEffect(() => {
    if (language && i18n.language !== language) void i18n.changeLanguage(language);
  }, [language, i18n]);
}
