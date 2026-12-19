import type { Project } from '@/types/projects';

export function arrangeDeck(projects: readonly Project[]): Project[] {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);
  const half = Math.floor(others.length / 2);
  return [...others.slice(0, half), ...featured, ...others.slice(half)];
}
