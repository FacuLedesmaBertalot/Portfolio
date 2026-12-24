import { useParams } from 'react-router';
import App from '@/App';
import { useUrlLanguage } from '@/hooks/i18n/useUrlLanguage';
import { toLanguage } from '@/lib/routing/languagePaths';
import { LanguageRedirect } from '@/routes/LanguageRedirect';

export function LanguageRoute() {
  const language = toLanguage(useParams().lang);
  useUrlLanguage(language);

  return language ? <App /> : <LanguageRedirect />;
}
