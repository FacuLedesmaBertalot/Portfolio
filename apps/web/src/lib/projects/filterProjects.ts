import type { Project, ProjectCategory } from '@/types/projects';

export interface ProjectFilter {
  category: ProjectCategory | 'all';
  technology: string;
}

export const noFilter: ProjectFilter = { category: 'all', technology: '' };

export function filterProjects(projects: readonly Project[], filter: ProjectFilter): Project[] {
  return projects.filter(
    (project) =>
      (filter.category === 'all' || project.category === filter.category) &&
      (filter.technology === '' || project.stack.includes(filter.technology)),
  );
}

export function listTechnologies(projects: readonly Project[]): string[] {
  const technologies = new Set(projects.flatMap((project) => project.stack));
  return [...technologies].sort((a, b) => a.localeCompare(b));
}
