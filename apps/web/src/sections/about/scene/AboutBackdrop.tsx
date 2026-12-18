import { Container } from '@/components/ui/Container';
import { relayStill } from '@/lib/scene/relay/relayAttrs';
import { cx } from '@/lib/ui/cx';
import { TowerDefs } from '@/sections/about/scene/TowerDefs';
import { TowerStage } from '@/sections/about/scene/TowerStage';
import { TOWER_STRIP } from '@/sections/about/scene/towerStrip';

export function AboutBackdrop() {
  return (
    <div className={cx('absolute inset-0', TOWER_STRIP)}>
      <TowerDefs />
      <TowerStage />
      <div {...relayStill} className="absolute inset-0">
        <div className="absolute inset-0 bg-grain opacity-[0.07] dark:opacity-[0.09] dark:invert" />
      </div>
    </div>
  );
}

export function AboutVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--tower-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem,var(--canvas)_calc(100%-3rem),transparent)] lg:hidden" />
      <Container className="absolute inset-0 hidden lg:flex">
        <div className="w-2/5 shrink-0" />
        <div className="relative flex-1">
          <div className="absolute inset-y-0 right-[-50vw] -left-24 bg-[linear-gradient(to_right,transparent,var(--canvas)_7rem)] mask-[linear-gradient(to_bottom,transparent,black_5rem,black_calc(100%-5rem),transparent)]" />
        </div>
      </Container>
    </div>
  );
}
