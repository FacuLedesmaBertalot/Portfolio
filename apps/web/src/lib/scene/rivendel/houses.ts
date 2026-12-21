import { rect, scallops, sweep, type Box } from '@/lib/scene/rivendel/curves';
import { hall } from '@/lib/scene/rivendel/halls';
import {
  building,
  face,
  mirror,
  stroke,
  type Building,
  type Mark,
} from '@/lib/scene/rivendel/marks';
import { finial, roofSlope } from '@/lib/scene/rivendel/roofs';
import { arcade, masonry } from '@/lib/scene/rivendel/stonework';
import { belvedere, dormer, octagonTower, portal } from '@/lib/scene/rivendel/towers';
import { lilyTower } from '@/lib/scene/rivendel/turrets';

function podium(box: Box, seed: number): Mark[] {
  const { x, width, top } = box;
  return [
    face('stone', rect(box)),
    ...masonry(box, seed, 10),
    face('wall', scallops(x - 3, x + width + 3, { y: top + 5, size: 10 })),
    face('wall', rect({ x: x - 4, width: width + 8, top, foot: top + 5 })),
  ];
}

const longWing: Mark[] = [
  ...arcade(
    { x: 326, width: 330, top: 458, foot: 518, bays: 16, column: 3.4, band: 10 },
    'wallShade',
  ),
  ...roofSlope({
    front: sweep([650, 392], [660, 466]),
    back: sweep([326, 392], [312, 466]),
    columns: 24,
    rows: 6,
    seed: 2633,
  }),
  finial([326, 392], -1),
];

export const mainHouse: readonly Building[] = [
  building('lily', lilyTower({ axis: 474, half: 25, tip: 104, base: 236, foot: 396 })),
  building('belvedere', belvedere({ axis: 752, half: 25, tip: 222, foot: 346 }, 2)),
  building('long-wing', longWing),
  building('stair', octagonTower({ axis: 398, half: 31, tip: 282, foot: 520 })),
  building(
    'long-hall',
    hall({
      peak: [548, 396],
      left: [452, 484],
      right: [644, 484],
      back: { peak: [478, 392], eave: [402, 476] },
      floor: 526,
      bays: 7,
      sideBays: 3,
      gable: 'tracery',
      seed: 2647,
    }),
  ),
  building('podium', [
    stroke(
      'beam',
      [
        [882, 474],
        [882, 604],
      ],
      [
        [904, 474],
        [904, 610],
      ],
    ),
    ...podium({ x: 706, width: 166, top: 476, foot: 560 }, 2657),
  ]),
  building(
    'high-hall',
    hall({
      peak: [834, 308],
      left: [756, 408],
      right: [916, 410],
      back: { peak: [732, 318], eave: [670, 410] },
      floor: 478,
      bays: 4,
      sideBays: 6,
      gable: 'gallery',
      balcony: 10,
      seed: 2659,
    }),
  ),
  building('gate', portal({ axis: 684, half: 35, tip: 282, foot: 524 })),
];

export const farHouse: readonly Building[] = [
  building('watch', belvedere({ axis: 1436, half: 29, tip: 276, foot: 500 }, 3)),
  building(
    'guest-hall',
    hall({
      peak: [1398, 394],
      left: [1312, 484],
      right: [1486, 486],
      back: { peak: [1262, 398], eave: [1190, 484] },
      floor: 558,
      bays: 6,
      sideBays: 6,
      gable: 'tracery',
      balcony: 8,
      seed: 2663,
    }),
  ),
];

const PORCH_AXIS = 1240;
const porch = mirror(
  hall({
    peak: [1270, 424],
    left: [1218, 508],
    right: [1322, 506],
    back: { peak: [1184, 430], eave: [1142, 508] },
    floor: 568,
    bays: 3,
    sideBays: 4,
    gable: 'gallery',
    seed: 2671,
  }),
  PORCH_AXIS,
);

export const bridgeHouse: readonly Building[] = [
  building('porch-tower', octagonTower({ axis: 1290, half: 21, tip: 344, foot: 500 })),
  building('porch', [
    ...porch,
    ...[1250, 1277, 1304].flatMap((x) => dormer({ x, width: 21, top: 446, foot: 497 })),
  ]),
];

export const hearths = [
  { x: 548, y: 492, rx: 130, ry: 58 },
  { x: 684, y: 404, rx: 62, ry: 76 },
  { x: 834, y: 442, rx: 118, ry: 58 },
  { x: 474, y: 188, rx: 46, ry: 62 },
  { x: 1256, y: 530, rx: 100, ry: 54 },
  { x: 1398, y: 520, rx: 110, ry: 52 },
] as const;
