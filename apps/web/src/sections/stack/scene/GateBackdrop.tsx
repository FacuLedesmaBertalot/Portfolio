import { StageGrain } from '@/components/scene/relay/StageGrain';
import { cx } from '@/lib/ui/cx';
import { GateDefs } from '@/sections/stack/scene/GateDefs';
import { GateStage } from '@/sections/stack/scene/GateStage';
import { GATE_STRIP } from '@/sections/stack/scene/gateStrip';

export function GateBackdrop() {
  return (
    <div className={cx('absolute inset-0', GATE_STRIP)}>
      <GateDefs />
      <GateStage />
      <StageGrain />
    </div>
  );
}
