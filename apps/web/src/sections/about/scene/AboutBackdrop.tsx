import { StageGrain } from '@/components/scene/relay/StageGrain';
import { cx } from '@/lib/ui/cx';
import { TowerDefs } from '@/sections/about/scene/TowerDefs';
import { TowerStage } from '@/sections/about/scene/TowerStage';
import { TOWER_STRIP } from '@/sections/about/scene/towerStrip';

export function AboutBackdrop() {
  return (
    <div className={cx('absolute inset-0', TOWER_STRIP)}>
      <TowerDefs />
      <TowerStage />
      <StageGrain />
    </div>
  );
}
