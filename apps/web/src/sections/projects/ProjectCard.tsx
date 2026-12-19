import { Card } from '@/components/ui/Card';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { ProjectDetails } from '@/sections/projects/ProjectDetails';
import { ProjectLinks } from '@/sections/projects/ProjectLinks';
import { ProjectThumbnail } from '@/sections/projects/ProjectThumbnail';
import type { Project } from '@/types/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: Readonly<ProjectCardProps>) {
  const localized = useLocalized();
  const title = localized(project.title);
  const titleId = `project-${project.slug}-title`;

  return (
    <article aria-labelledby={titleId} tabIndex={-1} className="group/card outline-none">
      <Card className="flex flex-col gap-4 transition-[border-color,box-shadow] duration-200 ease-out-expo group-focus-within/card:border-transparent group-focus-within/card:shadow-raised group-hover/card:border-transparent group-hover/card:shadow-raised">
        <div className="relative">
          <ProjectThumbnail image={project.image} />
          <ProjectLinks title={title} repoUrl={project.repoUrl} demoUrl={project.demoUrl} />
        </div>
        <h3 id={titleId} className="min-h-[2lh] text-2xl font-semibold text-ink">
          {title}
        </h3>
        <p className="line-clamp-3 min-h-[3lh] text-sm text-ink-muted group-focus-within/card:line-clamp-none group-hover/card:line-clamp-none">
          {localized(project.description)}
        </p>
        <ProjectDetails slug={project.slug} title={title} stack={project.stack} />
      </Card>
    </article>
  );
}
