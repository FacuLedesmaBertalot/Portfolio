import type { Localized } from '@portfolio/shared';

export type ProjectCategory = 'fullstack' | 'frontend' | 'backend';

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
}

export type ProjectTopic =
  'overview' | 'implementation' | 'deployment' | 'challenges' | 'learnings';

export type ProjectDetail = Partial<Record<ProjectTopic, Localized<string>>>;

export interface Project extends ProjectDetail {
  id: string;
  slug: string;
  title: Localized<string>;
  description: Localized<string>;
  image?: ProjectImage;
  stack: readonly string[];
  repoUrl: string;
  demoUrl?: string;
  featured: boolean;
  category: ProjectCategory;
  date: `${number}-${number}`;
}
