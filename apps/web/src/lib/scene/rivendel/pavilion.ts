import { beads, bezier, rect } from '@/lib/scene/rivendel/curves';
import { lacePost, laceVault } from '@/lib/scene/rivendel/lace';
import { building, face, stroke } from '@/lib/scene/rivendel/marks';
import { spire } from '@/lib/scene/rivendel/turrets';
import type { Point } from '@/lib/scene/sceneGeometry';

const SITE = { axis: 442, half: 52, foot: 662, spring: 634, eave: 606, tip: 560 } as const;
const BAYS = 3;
const bay = (SITE.half * 2) / BAYS;
const bays = Array.from({ length: BAYS + 1 }, (_, index) => SITE.axis - SITE.half + bay * index);

const hip = (across: number): Point[] =>
  bezier([
    [SITE.axis + 9 * across, SITE.tip],
    [SITE.axis + SITE.half * 0.78 * across, SITE.tip + 6],
    [SITE.axis + SITE.half * 0.9 * across, SITE.eave - 16],
    [SITE.axis + (SITE.half + 9) * across, SITE.eave],
  ]);

export const gazebo = building('pavilion', [
  ...bays
    .slice(0, BAYS)
    .flatMap((x) => laceVault({ x, width: bay, spring: SITE.spring, rise: 24, foot: SITE.foot })),
  face('roof', [...hip(-1), ...hip(1).toReversed()]),
  face('roofShade', [...hip(0.4), ...hip(1).toReversed()]),
  stroke('ink', hip(-0.7), hip(-0.36), hip(0), hip(0.7)),
  face('wall', beads([SITE.axis - 61, SITE.eave + 3], [SITE.axis + 61, SITE.eave + 3], 6)),
  ...spire({ axis: SITE.axis, half: 12, top: 524, foot: SITE.tip + 2 }),
  ...bays.map((x) => lacePost(x, SITE.spring, SITE.foot)),
  face('stone', rect({ x: SITE.axis - 60, width: 120, top: SITE.foot, foot: SITE.foot + 5 })),
  face('stone', rect({ x: SITE.axis - 68, width: 136, top: SITE.foot + 5, foot: SITE.foot + 11 })),
]);
