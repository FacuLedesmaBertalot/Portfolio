import { lazy, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { projects } from '@/data/projects/projects';
import type { NavSectionId } from '@/data/site/navigation';
import { useProjectFilter } from '@/hooks/projects/useProjectFilter';
import { arrangeDeck } from '@/lib/projects/arrangeDeck';
import { filterProjects, listTechnologies } from '@/lib/projects/filterProjects';
import { cx } from '@/lib/ui/cx';
import { ProjectDeck } from '@/sections/projects/ProjectDeck';
import { ProjectFilters } from '@/sections/projects/ProjectFilters';
import { CityVeil } from '@/sections/projects/scene/CityVeil';
import { CITY_STRIP, CITY_VISTA } from '@/sections/projects/scene/cityStrip';
import { TechTerminal } from '@/sections/projects/TechTerminal';

const CityBackdrop = lazy(async () => ({
  default: (await import('@/sections/projects/scene/CityBackdrop')).CityBackdrop,
}));

const SECTION_ID = 'projects' satisfies NavSectionId;
const TITLE_ID = 'projects-title';
const technologies = listTechnologies(projects);

export function Projects() {
  const { t } = useTranslation('nav');
  const { filter, resets, setCategory, setTechnology, clearAll } = useProjectFilter();
  const deck = useMemo(() => arrangeDeck(filterProjects(projects, filter)), [filter]);

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={TITLE_ID}
      className={cx(
        'relative isolate scroll-mt-16 overflow-clip pt-(--city-h) pb-16 lg:pb-24',
        CITY_STRIP,
        CITY_VISTA,
      )}
    >
      <ScenePlace id="minas-tirith">
        <CityBackdrop />
      </ScenePlace>
      <CityVeil />
      <Container>
        <SectionTitle id={TITLE_ID} className="mb-10 md:mb-14">
          {t('projects')}
        </SectionTitle>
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
      </Container>
    </section>
  );
}
