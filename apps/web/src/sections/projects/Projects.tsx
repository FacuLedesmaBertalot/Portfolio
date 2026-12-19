import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Section } from '@/components/ui/Section';
import { projects } from '@/data/projects/projects';
import type { NavSectionId } from '@/data/site/navigation';
import { useProjectFilter } from '@/hooks/projects/useProjectFilter';
import { arrangeDeck } from '@/lib/projects/arrangeDeck';
import { filterProjects, listTechnologies } from '@/lib/projects/filterProjects';
import { ProjectDeck } from '@/sections/projects/ProjectDeck';
import { ProjectFilters } from '@/sections/projects/ProjectFilters';
import { TechTerminal } from '@/sections/projects/TechTerminal';

const SECTION_ID = 'projects' satisfies NavSectionId;
const technologies = listTechnologies(projects);

export function Projects() {
  const { t } = useTranslation('nav');
  const { filter, resets, setCategory, setTechnology, clearAll } = useProjectFilter();
  const deck = useMemo(() => arrangeDeck(filterProjects(projects, filter)), [filter]);

  return (
    <Section id={SECTION_ID} title={t('projects')} className="bg-canvas">
      <div className="space-y-6">
        <TechTerminal
          key={resets}
          tabs={<ProjectFilters category={filter.category} onChange={setCategory} />}
          technologies={technologies}
          technology={filter.technology}
          count={deck.length}
          onFilter={setTechnology}
        />
        <ProjectDeck projects={deck} onClear={clearAll} />
      </div>
    </Section>
  );
}
