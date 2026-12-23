import { useTranslation } from 'react-i18next';
import { BackToProjects } from '@/pages/project/BackToProjects';

export function ProjectNotFound() {
  const { t } = useTranslation('projects');

  return (
    <div className="max-w-xl space-y-6 lg:rounded-lg lg:bg-surface lg:p-10 lg:shadow-raised">
      <BackToProjects />
      <h1 className="text-3xl font-semibold text-ink">{t('detail.notFound')}</h1>
    </div>
  );
}
