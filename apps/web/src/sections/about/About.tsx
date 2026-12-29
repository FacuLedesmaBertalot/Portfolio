import { lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { education, experience } from '@/data/about/background';
import type { NavSectionId } from '@/data/site/navigation';
import { cx } from '@/lib/ui/cx';
import { AboutBio } from '@/sections/about/AboutBio';
import { BackgroundList } from '@/sections/about/BackgroundList';
import { ProfilePhoto } from '@/sections/about/ProfilePhoto';
import { AboutVeil } from '@/sections/about/scene/AboutVeil';
import { TOWER_STRIP } from '@/sections/about/scene/towerStrip';

const AboutBackdrop = lazy(async () => ({
  default: (await import('@/sections/about/scene/AboutBackdrop')).AboutBackdrop,
}));

const SECTION_ID = 'about' satisfies NavSectionId;
const TITLE_ID = 'about-title';

export function About() {
  const { t } = useTranslation(['about', 'nav']);

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={TITLE_ID}
      className={cx(
        'relative isolate scroll-mt-16 overflow-clip pt-(--tower-h) pb-16 lg:pt-24 lg:pb-24',
        TOWER_STRIP,
      )}
    >
      <ScenePlace id="barad-dur">
        <AboutBackdrop />
      </ScenePlace>
      <AboutVeil />
      <Container>
        <div className="space-y-12 lg:ml-auto lg:w-3/5">
          <div>
            <SectionTitle id={TITLE_ID} className="mb-8">
              {t('nav:about')}
            </SectionTitle>
            <div className="grid gap-8 md:grid-cols-[1fr_14rem] md:items-start">
              <AboutBio />
              <ProfilePhoto />
            </div>
          </div>
          <BackgroundList title={t('experience')} entries={experience} />
          <BackgroundList title={t('education')} entries={education} />
        </div>
      </Container>
    </section>
  );
}
