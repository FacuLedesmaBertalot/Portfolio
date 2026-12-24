import { projectTopics } from '@/data/projects/topics';
import { filledTopics } from '@/lib/projects/filledTopics';
import { BackToProjects } from '@/pages/project/BackToProjects';
import { ProjectFacts } from '@/pages/project/ProjectFacts';
import { ProjectShot } from '@/pages/project/ProjectShot';
import { ProjectSummary } from '@/pages/project/ProjectSummary';
import { ProjectTopics } from '@/pages/project/ProjectTopics';
import type { Project } from '@/types/projects';

export function ProjectOverview({ project }: Readonly<{ project: Project }>) {
  const { title, description, image, stack, repoUrl, demoUrl } = project;

  return (
    <article className="space-y-8 lg:grid lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)] lg:gap-x-16 lg:gap-y-8 lg:space-y-0">
      <div
        aria-hidden="true"
        className="hidden rounded-lg bg-surface shadow-raised lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:block"
      />
      <div className="space-y-6 lg:col-start-1 lg:row-start-1 lg:px-10 lg:pt-10">
        <BackToProjects />
        <ProjectSummary title={title} description={description} />
      </div>
      <div className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start">
        <ProjectShot title={title} image={image} />
      </div>
      <div className="lg:col-start-1 lg:row-start-2 lg:px-10">
        <ProjectFacts title={title} stack={stack} repoUrl={repoUrl} demoUrl={demoUrl} />
      </div>
      <div className="lg:col-start-1 lg:row-start-3 lg:px-10 lg:pb-10">
        <ProjectTopics slug={project.slug} topics={filledTopics(project, projectTopics)} />
      </div>
    </article>
  );
}
