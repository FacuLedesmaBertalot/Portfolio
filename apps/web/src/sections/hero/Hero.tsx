import { Download } from 'lucide-react';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { MotionToggle } from '@/components/toggles/MotionToggle';
import { SocialLink } from '@/components/ui/SocialLink';
import { cv } from '@/data/site/cv';
import type { NavSectionId } from '@/data/site/navigation';
import { socialLinks } from '@/data/site/social';
import { useHeroSequence } from '@/hooks/typewriter/useHeroSequence';
import { useInView } from '@/hooks/motion/useInView';
import { usePageVisible } from '@/hooks/motion/usePageVisible';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { useSceneryMotion } from '@/hooks/scene/sceneStageContext';
import { cx } from '@/lib/ui/cx';
import { HeroBackdrop, HeroVeil } from '@/sections/hero/HeroBackdrop';
import { HeroTitle } from '@/sections/hero/HeroTitle';
import { SCENE_HEIGHT } from '@/sections/hero/scene/sceneHeight';

const SECTION_ID = 'hero';
const TITLE_ID = 'hero-title';
const PROJECTS_HREF = '#projects' satisfies `#${NavSectionId}`;

// El email vive en el footer y en Contacto; el Hero muestra solo los perfiles.
const profileLinks = socialLinks.filter(({ id }) => id !== 'email');

// Entrada escalonada: no espera al typewriter, para no demorar la acción principal. Cada
// bloque llega con menos recorrido y menos duración que el anterior, y a un ritmo distinto.
const rise = 'animate-rise motion-reduce:animate-none';
const riseTagline = cx(rise, '[--rise-delay:250ms] [--rise-duration:600ms] [--rise-y:0.75rem]');
const riseActions = cx(rise, '[--rise-delay:380ms] [--rise-duration:500ms] [--rise-y:0.5rem]');
const riseProfiles = cx(rise, '[--rise-delay:480ms] [--rise-duration:400ms] [--rise-y:0rem]');

export function Hero() {
  const { t } = useTranslation('hero');
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const pageVisible = usePageVisible();
  const { paused: userPaused, togglePaused } = useSceneryMotion();
  const paused = userPaused || !inView || !pageVisible;
  const { name, role, roleId } = useHeroSequence({ paused });

  return (
    <section
      ref={sectionRef}
      id={SECTION_ID}
      aria-labelledby={TITLE_ID}
      className={cx(
        'relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden pt-16 pb-(--scene-h) md:pt-24 lg:pb-24',
        SCENE_HEIGHT,
      )}
    >
      <ScenePlace id="mount-doom">
        <HeroBackdrop hostRef={sectionRef} role={roleId} running={!userPaused && pageVisible} />
      </ScenePlace>
      <HeroVeil />
      <Container>
        <div className="lg:w-3/5">
          <HeroTitle titleId={TITLE_ID} name={name} role={role} />
          <p className={cx(riseTagline, 'mt-8 max-w-[65ch] text-lg text-ink-muted md:text-xl')}>
            {t('tagline')}
          </p>
          <div className={cx(riseActions, 'mt-10 flex flex-wrap items-center gap-3')}>
            <ButtonLink href={PROJECTS_HREF}>{t('projects')}</ButtonLink>
            {cv.available && (
              <ButtonLink href={cv.href} download variant="accent">
                <Download size={18} aria-hidden />
                {t('cv')}
              </ButtonLink>
            )}
          </div>
          {/* -ml-3: el ícono (20 px) está centrado en un área táctil de 44 px; así queda a ras del texto. */}
          <div className={cx(riseProfiles, '-ml-3 mt-8 flex items-center gap-1')}>
            <ul aria-label={t('profiles')} className="flex gap-1">
              {profileLinks.map((link) => (
                <li key={link.id}>
                  <SocialLink {...link} />
                </li>
              ))}
            </ul>
            {!reduced && <MotionToggle paused={userPaused} onToggle={togglePaused} />}
          </div>
        </div>
      </Container>
    </section>
  );
}
