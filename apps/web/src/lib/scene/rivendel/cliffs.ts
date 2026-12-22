import { VALE_FRAME } from '@/lib/scene/rivendel/view';
import {
  closed,
  points,
  polyline,
  ridge,
  roughen,
  washSpan,
  type Point,
} from '@/lib/scene/sceneGeometry';
import { blooms, hatch, shards } from '@/lib/scene/sceneStrokes';
import { picker } from '@/lib/scene/stone/carve';

interface Area {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface FacetOptions {
  count: number;
  seed: number;
  wide: readonly [number, number];
  tall: readonly [number, number];
}

export function facets(area: Area, { count, seed, wide, tall }: FacetOptions): string {
  const pick = picker(seed);
  return Array.from({ length: count }, (_, index) => {
    const x = area.x + pick(0, area.width);
    const y = area.y + pick(0, area.height);
    const w = pick(...wide);
    const h = pick(...tall);
    const outline: Point[] = [
      [x, y],
      [x + w * pick(0.7, 1), y + h * pick(0.08, 0.2)],
      [x + w * pick(0.6, 1), y + h * pick(0.55, 0.75)],
      [x + w * pick(0.1, 0.4), y + h],
      [x - w * pick(0, 0.25), y + h * pick(0.4, 0.6)],
      [x, y],
    ];
    return closed(roughen(outline, { depth: 2, amplitude: w * 0.35, seed: seed + index }));
  }).join('');
}

const land = (text: string, amplitude: number, seed: number) =>
  roughen(points(text), { depth: 4, amplitude, seed });

function massif(line: readonly Point[], washFloor: number) {
  return {
    line,
    body: ridge(line, VALE_FRAME),
    edge: polyline(line),
    wash: washSpan(line, washFloor),
  };
}

export const farWall = massif(
  land(
    `-2400,300 900,320 1100,250 1190,292 1290,270 1400,318 1470,336 1560,332 1600,268 1650,208
     1740,120 1880,40 2300,-60 4000,-200`,
    20,
    2003,
  ),
  860,
);
const farBox = { x: 1180, y: 280, width: 900, height: 360 };
export const farShade = facets(farBox, { count: 26, seed: 2011, wide: [20, 60], tall: [90, 240] });

export const greatWall = massif(
  land(
    `-2400,-500 400,-260 640,-120 780,-40 846,34 910,60 958,140 1030,172 1078,262 1150,300 1196,384
     1270,420 1322,500 1390,560 1430,680 1462,860 1476,1300 4000,1900`,
    34,
    2017,
  ),
  820,
);
const wallBox = { x: -500, y: -40, width: 1880, height: 520 };
export const wallShade = facets(wallBox, {
  count: 88,
  seed: 2027,
  wide: [22, 80],
  tall: [90, 300],
});
export const wallLight = facets(wallBox, {
  count: 44,
  seed: 2029,
  wide: [12, 38],
  tall: [60, 190],
});
export const wallHatch = hatch(wallBox, { count: 90, seed: 2039, lean: -0.12, length: [16, 60] });
export const wallWarmth = blooms(
  { x: -300, y: 260, width: 1560, height: 240 },
  { count: 30, seed: 2053, size: [14, 44] },
);

export const hillside = massif(
  land(
    `-2400,600 -200,580 200,548 330,520 420,506 560,502 700,506 836,520 868,592 950,606 1060,598
     1160,608 1236,596 1266,572 1330,556 1452,552 1474,610 1480,700 1494,800 1500,960 1560,1160
     4000,1500`,
    12,
    2063,
  ),
  1000,
);
export const gorgeSide = massif(
  land('1546,1300 1562,1000 1572,820 1582,690 1606,636 1700,600 1900,540 4000,420', 14, 2069),
  1000,
);

const slopeBox = { x: -300, y: 540, width: 1130, height: 190 };
export const slopeGold = blooms(slopeBox, { count: 34, seed: 2081, size: [40, 130] });
export const slopeHatch = hatch(slopeBox, { count: 120, seed: 2083, lean: 0.5, length: [5, 14] });
const cragBox = { x: 330, y: 640, width: 1180, height: 300 };
export const cragShade = facets(cragBox, {
  count: 62,
  seed: 2087,
  wide: [18, 64],
  tall: [70, 220],
});
export const cragLight = facets(cragBox, {
  count: 34,
  seed: 2089,
  wide: [10, 30],
  tall: [40, 130],
});
export const cragHatch = hatch(cragBox, { count: 120, seed: 2099, lean: -0.1, length: [12, 40] });
export const cragShards = shards(cragBox, { count: 90, seed: 2111, size: [6, 22] });

const leftLine = land(
  `-2400,-260 -420,-120 -240,-30 -120,70 -40,120 20,150 74,236 120,300 150,392 206,470 232,560
   286,640 306,740 352,820 372,920 430,1010 470,1200 520,1500`,
  26,
  2113,
);
const rightLine = land(
  `1500,1500 1560,1200 1590,1020 1612,880 1630,760 1652,640 1672,520 1716,430 1744,320 1808,230
   1870,150 2040,60 4000,-120`,
  26,
  2129,
);
const { floor, left, right } = VALE_FRAME;

const beyond = (areas: readonly Area[], seed: number, wide: FacetOptions['wide']) =>
  areas
    .map((area, index) =>
      facets(area, { count: 46, seed: seed + index * 100, wide, tall: [130, 400] }),
    )
    .join('');
const beyondLeft: readonly Area[] = [
  { x: -1700, y: -60, width: 1200, height: 1800 },
  { x: -560, y: 820, width: 1060, height: 900 },
];
const beyondRight: readonly Area[] = [
  { x: 2280, y: -20, width: 1200, height: 1800 },
  { x: 1560, y: 840, width: 820, height: 900 },
];
export const nearLeft = {
  body: closed([[left, floor], ...leftLine, [520, floor]]),
  edge: polyline(leftLine),
  shade:
    facets(
      { x: -520, y: -20, width: 900, height: 860 },
      { count: 76, seed: 2131, wide: [30, 96], tall: [100, 330] },
    ) + beyond(beyondLeft, 2179, [40, 120]),
  light:
    facets(
      { x: -520, y: 40, width: 860, height: 820 },
      { count: 40, seed: 2137, wide: [12, 40], tall: [60, 200] },
    ) + beyond(beyondLeft, 2203, [14, 46]),
  moss: blooms(
    { x: -520, y: 60, width: 780, height: 700 },
    { count: 34, seed: 2141, size: [10, 32] },
  ),
};
export const nearRight = {
  body: closed([[1500, floor], ...rightLine, [right, floor]]),
  edge: polyline(rightLine),
  shade:
    facets(
      { x: 1580, y: 120, width: 760, height: 780 },
      { count: 58, seed: 2143, wide: [28, 90], tall: [100, 320] },
    ) + beyond(beyondRight, 2207, [40, 120]),
  light:
    facets(
      { x: 1600, y: 160, width: 720, height: 740 },
      { count: 30, seed: 2153, wide: [12, 38], tall: [60, 190] },
    ) + beyond(beyondRight, 2213, [14, 46]),
  moss: blooms(
    { x: 1660, y: 200, width: 640, height: 640 },
    { count: 26, seed: 2161, size: [10, 30] },
  ),
};
