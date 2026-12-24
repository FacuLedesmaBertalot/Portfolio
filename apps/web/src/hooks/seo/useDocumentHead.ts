import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { pathWithoutLanguage } from '@/lib/routing/languagePaths';
import { applyHead } from '@/lib/seo/applyHead';
import { pageHead } from '@/lib/seo/pageHead';

export function useDocumentHead() {
  const language = useLanguage();
  const path = pathWithoutLanguage(useLocation().pathname);

  useEffect(() => {
    applyHead(pageHead(language, path));
  }, [language, path]);
}
