import { Container } from '@/components/ui/Container';
import { relayStill } from '@/lib/scene/relay/relayAttrs';
import { cx } from '@/lib/ui/cx';
import { GateDefs } from '@/sections/stack/scene/GateDefs';
import { GateStage } from '@/sections/stack/scene/GateStage';
import { GATE_STRIP } from '@/sections/stack/scene/gateStrip';

export function GateBackdrop() {
  return (
    <div className={cx('absolute inset-0', GATE_STRIP)}>
      <GateDefs />
      <GateStage />
      <div {...relayStill} className="absolute inset-0">
        <div className="absolute inset-0 bg-grain opacity-[0.07] dark:opacity-[0.09] dark:invert" />
      </div>
    </div>
  );
}

export function GateVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--gate-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem)] lg:hidden" />
      <Container className="relative hidden lg:block">
        <div className="absolute top-0 right-[-50vw] left-[calc(40%-6rem)] h-96 bg-[linear-gradient(to_right,transparent,var(--canvas)_7rem)] mask-[linear-gradient(to_bottom,transparent,black_5rem,black_55%,transparent)]" />
      </Container>
    </div>
  );
}
