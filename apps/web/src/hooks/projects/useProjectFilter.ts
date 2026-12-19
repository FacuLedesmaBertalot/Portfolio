import { useState } from 'react';
import { noFilter, type ProjectFilter } from '@/lib/projects/filterProjects';

export function useProjectFilter() {
  const [filter, setFilter] = useState(noFilter);
  const [resets, setResets] = useState(0);

  const setCategory = (category: ProjectFilter['category']) => {
    setFilter((current) => ({ ...current, category }));
  };
  const setTechnology = (technology: string) => {
    setFilter((current) => ({ ...current, technology }));
  };
  const clearAll = () => {
    setFilter(noFilter);
    setResets((count) => count + 1);
  };

  return { filter, resets, setCategory, setTechnology, clearAll };
}
