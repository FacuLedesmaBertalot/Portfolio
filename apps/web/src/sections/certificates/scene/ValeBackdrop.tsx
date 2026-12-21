import { StageGrain } from '@/components/scene/relay/StageGrain';
import { Container } from '@/components/ui/Container';
import { relayBackdrop } from '@/lib/scene/relay/relayAttrs';
import { cx } from '@/lib/ui/cx';
import { ValeDefs } from '@/sections/certificates/scene/ValeDefs';
import { ValeLeaves } from '@/sections/certificates/scene/ValeLeaves';
import { ValeStage } from '@/sections/certificates/scene/ValeStage';
import { VALE_STRIP } from '@/sections/certificates/scene/valeStrip';

export function ValeBackdrop() {
  return (
    <div className={cx('absolute inset-0', VALE_STRIP)}>
      <ValeDefs />
      <div
        {...relayBackdrop}
        className="absolute inset-0 bg-linear-to-b from-sky-200 via-ochre-100 via-45% to-cloud-50 to-80% dark:from-cloud-950 dark:via-cloud-800 dark:to-cloud-700"
      />
      <ValeStage />
      <ValeLeaves />
      <StageGrain />
    </div>
  );
}

export function ValeVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--vale-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem)] lg:hidden" />
      <Container className="relative hidden lg:block">
        <div className="absolute top-[calc(var(--vale-vista)-1.5rem)] -left-52 h-72 w-[52rem] bg-[radial-gradient(closest-side,var(--canvas),transparent)] opacity-90" />
      </Container>
    </div>
  );
}
