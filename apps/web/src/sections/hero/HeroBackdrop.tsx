import { useRef, type RefObject } from 'react';
import type { HeroRoleId } from '@/data/hero/heroRoles';
import { usePointerParallax } from '@/hooks/motion/usePointerParallax';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { relayBackdrop, relayStill } from '@/lib/scene/relay/relayAttrs';
import { cx } from '@/lib/ui/cx';
import { MountainScene } from '@/sections/hero/scene/MountainScene';
import { SCENE_HEIGHT } from '@/sections/hero/scene/sceneHeight';
import { SkyMurk } from '@/sections/hero/scene/SkyMurk';

interface HeroBackdropProps {
  /** El elemento sobre el que el cursor mueve las capas. */
  hostRef: RefObject<HTMLElement | null>;
  role: HeroRoleId;
  /** `false` apaga el parallax del cursor (las animaciones las pausa el escenario). */
  running: boolean;
}

/**
 * El fondo del Hero, el primer lugar del viaje: un paisaje de montaña a la acuarela, con un
 * volcán, una llanura de pasto seco y un cielo de ceniza y niebla espesa, como el de Mordor. El
 * rol que se escribe cambia la luz: el frontend es amanecer y el backend, forja. Las capas se
 * mueven con el cursor y, al bajar, la cámara las aleja (cada una a su ritmo). Se monta en el
 * escenario con `ScenePlace`; el cielo queda detrás de todo el viaje por Mordor.
 */
export function HeroBackdrop({ hostRef, role, running }: Readonly<HeroBackdropProps>) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  usePointerParallax(hostRef, sceneRef, running && !reduced);

  return (
    <div data-role={role} className={cx('group absolute inset-0', SCENE_HEIGHT)}>
      <div
        {...relayBackdrop}
        className="absolute inset-0 bg-linear-to-b from-cloud-300 via-cloud-100 via-50% to-sky-100 dark:from-cloud-950 dark:via-cloud-900 dark:to-sky-900"
      />
      <div {...relayStill} className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-t from-sky-200 via-transparent to-transparent opacity-30 transition-opacity duration-700 group-data-[role=frontend]:opacity-80 group-data-[role=backend]:opacity-0 dark:from-sky-800" />
      </div>
      <div ref={sceneRef} className="absolute inset-0">
        <SkyMurk />
        <MountainScene />
      </div>
    </div>
  );
}

/**
 * Lo que va con el texto del Hero y no con el paisaje: en modo claro, el papel que aclara el
 * fondo detrás del texto, y el grano. Sube con la página.
 */
export function HeroVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-radial-[ellipse_110%_55%_at_45%_40%] from-canvas via-canvas/90 to-transparent lg:bg-radial-[ellipse_54%_50%_at_28%_48%] dark:opacity-50" />
      <div className="absolute inset-0 bg-grain opacity-[0.07] [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_70%,transparent)] dark:opacity-[0.09] dark:invert" />
    </div>
  );
}
