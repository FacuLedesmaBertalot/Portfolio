import { StageGrain } from '@/components/scene/relay/StageGrain';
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
