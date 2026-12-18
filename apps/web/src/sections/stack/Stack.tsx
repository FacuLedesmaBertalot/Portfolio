import { useTranslation } from 'react-i18next';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Container } from '@/components/ui/Container';
import { skillSections } from '@/data/stack/skillSections';
import { skills } from '@/data/stack/skills';
import type { NavSectionId } from '@/data/site/navigation';
import { groupSkills } from '@/lib/stack/groupSkills';
import { SkillStack } from '@/sections/stack/SkillStack';

const SECTION_ID = 'stack' satisfies NavSectionId;
const TITLE_ID = 'stack-title';
const sections = groupSkills(skills, skillSections);

export function Stack() {
  const { t } = useTranslation(['stack', 'nav']);

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={TITLE_ID}
      className="relative isolate scroll-mt-16 overflow-clip py-16 lg:py-24"
    >
      <Container>
        <div className="space-y-8 lg:ml-auto lg:w-3/5">
          <div className="space-y-3">
            <SectionTitle id={TITLE_ID}>{t('nav:stack')}</SectionTitle>
            <p className="text-ink-muted">{t('intro')}</p>
          </div>
          <SkillStack sections={sections} />
        </div>
      </Container>
    </section>
  );
}
