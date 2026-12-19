import { ArrowLeft } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

export function BackToProjects() {
  const { t } = useTranslation('projects');
  const state: unknown = useLocation().state;
  const navigate = useNavigate();
  const fromHome = (state as { fromHome?: boolean } | null)?.fromHome === true;

  const goBack = (event: MouseEvent) => {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey;
    if (!fromHome || modified) return;
    event.preventDefault();
    void navigate(-1);
  };

  return (
    <Link
      to="/#projects"
      onClick={goBack}
      className={cx('inline-flex min-h-11 items-center gap-2 rounded-md text-link', focusRing)}
    >
      <ArrowLeft size={18} aria-hidden />
      {t('detail.back')}
    </Link>
  );
}
