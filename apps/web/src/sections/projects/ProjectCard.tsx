import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { ProjectLinks } from '@/sections/projects/ProjectLinks';
import { ProjectThumbnail } from '@/sections/projects/ProjectThumbnail';
import type { Project } from '@/types/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: Readonly<ProjectCardProps>) {
  const { t } = useTranslation('projects');
  const localized = useLocalized();
  const title = localized(project.title);
  const titleId = `project-${project.slug}-title`;

  return (
    <article aria-labelledby={titleId} className="h-full">
      <Card className="flex h-full flex-col gap-4 transition-[border-color,box-shadow] duration-200 ease-out-expo hover:border-transparent hover:shadow-raised has-focus-visible:border-transparent has-focus-visible:shadow-raised">
        <ProjectThumbnail image={project.image} />
        <h3 id={titleId} className="text-2xl font-semibold text-ink">
          {title}
        </h3>
        <p className="line-clamp-3 text-ink-muted">{localized(project.description)}</p>
        <ul aria-label={t('card.stackLabel')} className="flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <li key={technology} className="flex">
              <Badge>{technology}</Badge>
            </li>
          ))}
        </ul>
        <ProjectLinks title={title} repoUrl={project.repoUrl} demoUrl={project.demoUrl} />
      </Card>
    </article>
  );
}
