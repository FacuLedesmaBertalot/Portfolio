import { useTranslation } from 'react-i18next';
import { Section } from '@/components/ui/Section';
import { projects } from '@/data/projects/projects';
import type { NavSectionId } from '@/data/site/navigation';
import { arrangeDeck } from '@/lib/projects/arrangeDeck';
import { ProjectDeck } from '@/sections/projects/ProjectDeck';

const SECTION_ID = 'projects' satisfies NavSectionId;
const deck = arrangeDeck(projects);

export function Projects() {
  const { t } = useTranslation('nav');

  return (
    <Section id={SECTION_ID} title={t('projects')} className="bg-canvas">
      <ProjectDeck projects={deck} />
    </Section>
  );
}
