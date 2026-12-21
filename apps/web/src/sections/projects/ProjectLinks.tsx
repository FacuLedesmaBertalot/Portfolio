import { ProjectActions } from '@/sections/projects/ProjectActions';

interface ProjectLinksProps {
  title: string;
  repoUrl: string;
  demoUrl?: string;
}

export function ProjectLinks(props: Readonly<ProjectLinksProps>) {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-end justify-center gap-2 rounded-md bg-linear-to-t from-cloud-950/30 to-transparent p-3 opacity-0 transition-opacity duration-200 ease-out-expo group-focus-within/card:pointer-events-auto group-focus-within/card:opacity-100 group-hover/card:pointer-events-auto group-hover/card:opacity-100 motion-reduce:transition-none">
      <ProjectActions {...props} size="sm" />
    </div>
  );
}
