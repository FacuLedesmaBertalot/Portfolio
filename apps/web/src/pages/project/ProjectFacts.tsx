import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { ProjectActions } from '@/sections/projects/ProjectActions';
import type { Project } from '@/types/projects';

type ProjectFactsProps = Pick<Project, 'title' | 'stack' | 'repoUrl' | 'demoUrl'>;

export function ProjectFacts({ title, stack, repoUrl, demoUrl }: Readonly<ProjectFactsProps>) {
  const { t } = useTranslation('projects');
  const localized = useLocalized();

  return (
    <div className="space-y-5">
      <ul aria-label={t('card.stackLabel')} className="flex flex-wrap gap-2">
        {stack.map((technology) => (
          <li key={technology} className="flex">
            <Badge>{technology}</Badge>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <ProjectActions title={localized(title)} repoUrl={repoUrl} demoUrl={demoUrl} />
      </div>
    </div>
  );
}
