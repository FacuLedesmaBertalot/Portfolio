import { useTranslation } from 'react-i18next';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { MotionToggle } from '@/components/toggles/MotionToggle';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { NavSectionId } from '@/data/site/navigation';
import { skillSections } from '@/data/stack/skillSections';
import { skills } from '@/data/stack/skills';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { useSceneryMotion } from '@/hooks/scene/sceneStageContext';
import { groupSkills } from '@/lib/stack/groupSkills';
import { cx } from '@/lib/ui/cx';
import { GateBackdrop, GateVeil } from '@/sections/stack/scene/GateBackdrop';
import { GATE_STRIP } from '@/sections/stack/scene/gateStrip';
import { SkillStack } from '@/sections/stack/SkillStack';

const SECTION_ID = 'stack' satisfies NavSectionId;
const TITLE_ID = 'stack-title';
const sections = groupSkills(skills, skillSections);

export function Stack() {
  const { t } = useTranslation(['stack', 'nav']);
  const reduced = usePrefersReducedMotion();
  const { paused, togglePaused } = useSceneryMotion();

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={TITLE_ID}
      className={cx(
        'relative isolate scroll-mt-16 overflow-clip pt-(--gate-h) pb-16 lg:pt-24 lg:pb-24',
        GATE_STRIP,
      )}
    >
      <ScenePlace id="black-gate">
        <GateBackdrop />
      </ScenePlace>
      <GateVeil />
      <Container>
        <div className="space-y-8 lg:ml-auto lg:w-3/5">
          <div className="space-y-3">
            <SectionTitle id={TITLE_ID}>{t('nav:stack')}</SectionTitle>
            <p className="text-ink-muted">{t('intro')}</p>
          </div>
          <SkillStack sections={sections} />
          {!reduced && (
            <MotionToggle
              paused={paused}
              onToggle={togglePaused}
              className="border border-line bg-surface"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
