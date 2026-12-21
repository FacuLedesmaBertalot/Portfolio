import { LAND_FRAME } from '@/lib/scene/blackGate/view';
import { points, ridge, roughen } from '@/lib/scene/sceneGeometry';
import { pile } from '@/lib/scene/stone/blocks';

export const farCrag = pile({
  contour: points(`-560,470 -420,452 -300,462 -220,436 -140,448 -60,432 20,462 90,486 150,524`),
  rows: 4,
  drop: 36,
  step: 62,
  width: [70, 104],
  height: [56, 92],
  floor: 590,
  crest: 0.8,
  tilt: [-0.3, 0.08],
  grow: -0.2,
  seed: 907,
});

const cliffRocks = {
  rows: 4,
  drop: 136,
  step: 104,
  width: [120, 190],
  height: [230, 360],
  floor: 800,
  crest: 0.62,
  tilt: [-0.1, 0.42],
  grow: 0,
  seed: 911,
} as const;

export const cliff = pile({
  ...cliffRocks,
  contour: points(`745,560 790,450 850,370 920,310 1000,290 1150,310 1400,280 1700,300 2100,280`),
});
export const cliffRun = pile({
  ...cliffRocks,
  contour: points('2060,290 2500,310 2900,276 3400,300 3900,280'),
  step: 124,
  seed: 937,
});

export const scree = pile({
  contour: points(`660,716 700,690 750,682 820,672 900,690 1000,680`),
  rows: 4,
  drop: 40,
  step: 52,
  width: [56, 96],
  height: [48, 84],
  floor: 820,
  crest: 0.75,
  tilt: [-0.4, 0.2],
  grow: -0.12,
  seed: 919,
});

const frontRocks = {
  rows: 7,
  drop: 78,
  step: 124,
  width: [130, 210],
  height: [96, 160],
  floor: 1420,
  crest: 0.75,
  tilt: [-0.42, 0.14],
  grow: 0.12,
  seed: 929,
} as const;

export const nearRocks = pile({
  ...frontRocks,
  contour: points(
    `-560,850 -380,820 -220,800 -80,760 40,742 110,780 180,850 300,905 420,920 540,900 640,850
     760,810 900,786 1100,800 1300,780 1600,800 2100,790`,
  ),
});
export const nearRun = [
  ...pile({
    ...frontRocks,
    contour: points('-1500,850 -1000,866 -620,846'),
    step: 150,
    seed: 967,
  }),
  ...pile({
    ...frontRocks,
    contour: points('2050,800 2500,780 3000,806 3600,784 5200,800'),
    step: 150,
    seed: 941,
  }),
];

export const NEAR_WASH = [1300, 2000] as const;

export const nearFloor = ridge(
  roughen(points(`-1900,940 -700,930 0,900 180,950 400,980 640,950 1000,930 2900,920`), {
    depth: 3,
    amplitude: 14,
    seed: 947,
  }),
  LAND_FRAME,
);
