import { useCallback, useState } from 'react';
import { homeMemory } from '@/lib/projects/homeMemory';
import type { Project } from '@/types/projects';

export function useDeck(projects: readonly Project[]) {
  const [activeId, setActiveId] = useState(homeMemory.activeProject);
  const found = projects.findIndex((project) => project.id === activeId);
  const index = found === -1 ? Math.floor((projects.length - 1) / 2) : found;

  const show = useCallback(
    (next: number) => {
      const project = next < 0 ? undefined : projects.at(next);
      if (!project) return;
      homeMemory.activeProject = project.id;
      setActiveId(project.id);
    },
    [projects],
  );

  return { index, show };
}
