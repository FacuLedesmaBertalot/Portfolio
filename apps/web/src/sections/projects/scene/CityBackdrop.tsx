import { StageGrain } from '@/components/scene/relay/StageGrain';
import { Container } from '@/components/ui/Container';
import { relayBackdrop } from '@/lib/scene/relay/relayAttrs';
import { cx } from '@/lib/ui/cx';
import { CityDefs } from '@/sections/projects/scene/CityDefs';
import { CityStage } from '@/sections/projects/scene/CityStage';
import { CITY_STRIP } from '@/sections/projects/scene/cityStrip';

export function CityBackdrop({ strip = CITY_STRIP }: Readonly<{ strip?: string }>) {
  return (
    <div className={cx('absolute inset-0', strip)}>
      <CityDefs />
      <div
        {...relayBackdrop}
        className="absolute inset-0 bg-linear-to-b from-sky-100 to-cloud-50 to-60% dark:from-cloud-950 dark:to-cloud-900"
      />
      <CityStage />
      <StageGrain />
    </div>
  );
}

export function CityVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--city-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem)] lg:hidden" />
      <Container className="relative hidden lg:block">
        <div className="absolute top-[calc(var(--city-vista)-1.5rem)] -left-52 h-72 w-[48rem] bg-[radial-gradient(closest-side,var(--canvas),transparent)] opacity-85" />
      </Container>
    </div>
  );
}
