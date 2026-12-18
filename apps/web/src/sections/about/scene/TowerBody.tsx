import { MODEL_FIT } from '@/lib/scene/baradDur/model';
import {
  bladeLights,
  crownBlades,
  spire,
  spireLight,
  spireShade,
} from '@/lib/scene/baradDur/spire';
import { crownDetail, spireMasonry, spireRing } from '@/lib/scene/baradDur/spireDetail';
import { PEN, STONE } from '@/components/scene/stone/stoneTones';

const CROWN_FACE = 'M280 150H440V300H280Z';

function Crown() {
  return (
    <g>
      <path d={CROWN_FACE} className={STONE.dark} />
      <g fill="none" strokeLinecap="round">
        <path d={crownDetail.grooves} strokeWidth="2.4" className={PEN.rib} />
        <path d={crownDetail.lights} strokeWidth="0.8" className={PEN.light} />
        <path d={crownDetail.rim} strokeWidth="2.4" className={PEN.groove} />
      </g>
      <path d={crownDetail.window} className={STONE.hollow} />
    </g>
  );
}

function Masonry() {
  return (
    <g>
      <path d={spireMasonry.sunk} className={STONE.deep} />
      <path d={spireMasonry.faces} className={STONE.mid} />
      <path d={spireMasonry.lit} className={STONE.sheen} />
      <path d={spireMasonry.windows} className={STONE.hollow} />
      <g fill="none" strokeLinecap="round">
        <path d={spireMasonry.ledges} strokeWidth="1.4" className={PEN.groove} />
        <path d={spireMasonry.lights} strokeWidth="0.7" className={PEN.light} />
      </g>
      <path d={spireRing.teeth} className={STONE.sheen} />
      <path d={spireRing.arches} className={STONE.hollow} />
      <path d={spireLight} className={STONE.glow} />
      <path d={spireShade} className={STONE.shade} />
    </g>
  );
}

export function TowerBody() {
  return (
    <g transform={MODEL_FIT}>
      <path d={spire} className={STONE.dark} />
      <g clipPath="url(#about-spire-clip)">
        <Crown />
        <Masonry />
      </g>
      <path d={crownBlades} className={STONE.mid} />
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={bladeLights} strokeWidth="1" className={PEN.light} />
        <path d={crownBlades} strokeWidth="1" className={PEN.edge} />
        <path d={spire} strokeWidth="1.2" className={PEN.edge} />
      </g>
    </g>
  );
}
