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
  hostRef: RefObject<HTMLElement | null>;
  role: HeroRoleId;
  running: boolean;
}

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
