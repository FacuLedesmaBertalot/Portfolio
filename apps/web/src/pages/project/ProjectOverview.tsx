import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { ProjectActions } from '@/sections/projects/ProjectActions';
import { ProjectThumbnail } from '@/sections/projects/ProjectThumbnail';
import type { Project } from '@/types/projects';

export function ProjectOverview({ project }: Readonly<{ project: Project }>) {
  const { t } = useTranslation('projects');
  const localized = useLocalized();
  const title = localized(project.title);

  return (
    <article className="space-y-6">
      <h1 className="text-4xl font-semibold text-ink">{title}</h1>
      <ProjectThumbnail image={project.image} />
      <p className="text-ink-muted">{localized(project.description)}</p>
      <ul aria-label={t('card.stackLabel')} className="flex flex-wrap gap-2">
        {project.stack.map((technology) => (
          <li key={technology} className="flex">
            <Badge>{technology}</Badge>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <ProjectActions title={title} repoUrl={project.repoUrl} demoUrl={project.demoUrl} />
      </div>
    </article>
  );
}
