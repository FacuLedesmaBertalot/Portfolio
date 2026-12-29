import { StageGrain } from '@/components/scene/relay/StageGrain';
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
