import { StageGrain } from '@/components/scene/relay/StageGrain';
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
