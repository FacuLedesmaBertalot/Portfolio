import { Navigate, useLocation } from 'react-router';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { inLanguage } from '@/lib/routing/languagePaths';

export function LanguageRedirect() {
  const language = useLanguage();
  const location = useLocation();
  const { pathname, search, hash } = location;
  const to = { pathname: inLanguage(pathname, language), search, hash };

  return <Navigate replace to={to} state={location.state as unknown} />;
}
