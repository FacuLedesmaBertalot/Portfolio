import { StageGrain } from '@/components/scene/relay/StageGrain';
import { Container } from '@/components/ui/Container';
import { relayBackdrop } from '@/lib/scene/relay/relayAttrs';
import { cx } from '@/lib/ui/cx';
import { ShireDefs } from '@/sections/contact/scene/ShireDefs';
import { ShireStage } from '@/sections/contact/scene/ShireStage';
import { SHIRE_STRIP } from '@/sections/contact/scene/shireStrip';

export function ShireBackdrop() {
  return (
    <div className={cx('absolute inset-0', SHIRE_STRIP)}>
      <ShireDefs />
      <div
        {...relayBackdrop}
        className="absolute inset-0 bg-linear-to-b from-sky-300 via-sky-100 via-30% to-cloud-100 to-50% dark:from-cloud-950 dark:via-cloud-800 dark:to-cloud-700"
      />
      <ShireStage />
      <StageGrain />
    </div>
  );
}

export function ShireVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--shire-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem)] lg:hidden" />
      <Container className="relative hidden lg:block">
        <div className="absolute top-[calc(var(--shire-vista)-3.5rem)] -left-52 h-72 w-[52rem] bg-[radial-gradient(closest-side,var(--canvas),transparent)] opacity-90" />
      </Container>
    </div>
  );
}
