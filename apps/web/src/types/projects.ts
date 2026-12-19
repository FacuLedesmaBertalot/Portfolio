import type { Localized } from '@portfolio/shared';

export type ProjectCategory = 'fullstack' | 'frontend' | 'backend';

export interface ProjectImage {
  src: string;
  alt: Localized<string>;
}

export interface Project {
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
