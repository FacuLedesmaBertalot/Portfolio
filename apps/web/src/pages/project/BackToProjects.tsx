import { ArrowLeft } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { homePath } from '@/lib/routing/languagePaths';
import { readRouteState } from '@/lib/routing/routeState';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

export function BackToProjects() {
  const { t } = useTranslation('projects');
  const language = useLanguage();
  const state: unknown = useLocation().state;
  const navigate = useNavigate();
  const fromHome = readRouteState(state).fromHome === language;

  const goBack = (event: MouseEvent) => {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey;
    if (!fromHome || modified) return;
    event.preventDefault();
    void navigate(-1);
  };

  return (
    <Link
      to={homePath(language, 'projects')}
      onClick={goBack}
      className={cx('inline-flex min-h-11 items-center gap-2 rounded-md text-link', focusRing)}
    >
      <ArrowLeft size={18} aria-hidden />
      {t('detail.back')}
    </Link>
  );
}
