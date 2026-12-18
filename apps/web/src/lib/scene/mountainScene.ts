import {
  closed,
  mirrored,
  points,
  polyline,
  ridge,
  roughen,
  SCENE,
  washSpan,
  type Point,
  type RidgeFrame,
} from '@/lib/scene/sceneGeometry';
import type { RelayKind } from '@/lib/scene/relay/relayAttrs';
import { blooms, gullies, hatch, shards } from '@/lib/scene/sceneStrokes';

const crag = (text: string, amplitude: number, seed: number) =>
  roughen(points(text), { depth: 3, amplitude, seed });

const WASH_FLOOR = SCENE.height + SCENE.bleed;

const RANGE_FRAME: RidgeFrame = {
  floor: SCENE.height * 6,
  left: -SCENE.width * 8,
  right: SCENE.width * 9,
  taper: 160,
};
const VOLCANO_FRAME: RidgeFrame = {
  floor: WASH_FLOOR,
  left: -SCENE.width,
  right: SCENE.width * 2,
  taper: 160,
};
const range = (line: readonly Point[]) => ridge(mirrored(line, 5), RANGE_FRAME);

const hazeLine = crag(
  `0,236 70,214 140,228 210,190 290,222 360,206 430,236 520,222 600,248 680,230 760,254 840,236
   920,250 1000,226 1080,240 1160,196 1240,218 1320,184 1400,214 1440,202`,
  14,
  7,
);
export const hazeRange = range(hazeLine);

const farLine = crag(
  `0,268 40,240 80,252 130,196 170,210 210,166 240,178 280,146 320,184 360,172 410,222 460,244
   520,272 600,292 680,300 760,296 820,284 880,262 930,240 990,246 1060,196 1110,160 1150,170
   1190,108 1230,130 1270,84 1310,116 1350,98 1400,148 1440,136`,
  16,
  11,
);
export const farRange = range(farLine);
export const farBlooms = blooms(
  { x: 1060, y: 90, width: 420, height: 200 },
  { count: 8, seed: 13, size: [40, 100] },
);

const midLine = crag(
  `0,322 60,310 120,322 190,296 260,316 330,310 400,334 470,330 540,352 620,362 700,378 780,388
   860,400 1440,406`,
  10,
  23,
);
export const midRange = range(midLine);
export const midHatch = hatch(
  { x: 460, y: 296, width: 440, height: 110 },
  { count: 40, seed: 29, lean: -0.55, length: [6, 14] },
);

const leftFlank = crag(
  `520,480 560,462 600,466 640,436 676,440 704,404 740,398 772,356 806,350 832,300 858,292
   884,246 904,250 926,206 948,190 962,160 976,142`,
  7,
  31,
);
const rim: Point[] = [
  [984, 150],
  [996, 138],
  [1010, 152],
];
const rightFlank = crag(
  `1022,134 1034,154 1046,170 1062,200 1084,206 1104,240 1130,246 1150,280 1184,286 1210,322
   1250,330 1280,368 1330,378 1370,414 1440,428 1520,432`,
  7,
  47,
);
const outline = [...leftFlank, ...rim, ...rightFlank];

export const volcano = ridge(outline, VOLCANO_FRAME);
export const volcanoEdge = polyline(outline);
export const VOLCANO_BASE = 455;
export const CRATER = { x: 997, y: 143 } as const;
export const RANGE_WASH = {
  haze: washSpan(hazeLine, WASH_FLOOR),
  far: washSpan(farLine, WASH_FLOOR),
  mid: washSpan(midLine, WASH_FLOOR),
  rock: washSpan(outline, WASH_FLOOR),
} as const;

export const VOLCANO_FOOT = { x: CRATER.x, y: 432 } as const;

const shadeRidge = crag(
  `1004,150 1016,192 1008,236 1036,280 1030,334 1068,384 1062,436 1094,480`,
  6,
  59,
);
export const shadowFace = closed([...shadeRidge, [1520, 480], ...[...rightFlank].reverse()]);

function couloir(top: Point, foot: Point, seed: number): string {
  const [x, y] = top;
  const [fx, fy] = foot;
  const half = (fy - y) * 0.09;
  const left = roughen([top, [fx - half, fy]], { depth: 3, amplitude: 10, seed });
  const right = roughen([[fx + half, fy], top], { depth: 3, amplitude: 8, seed: seed + 1 });
  return closed([[x, y], ...left, ...right]);
}

export const couloirs = [
  couloir([884, 246], [912, 400], 61),
  couloir([832, 300], [846, 430], 63),
  couloir([948, 190], [968, 320], 65),
  couloir([772, 356], [790, 460], 67),
  couloir([1104, 240], [1124, 360], 69),
  couloir([1210, 322], [1226, 430], 71),
].join('');

export const rockHatch = hatch(
  { x: 560, y: 140, width: 460, height: 340 },
  { count: 70, seed: 73, lean: -0.6, length: [6, 16] },
);
export const shadeHatch = hatch(
  { x: 1000, y: 130, width: 460, height: 350 },
  { count: 150, seed: 83, lean: 0.5, length: [8, 22] },
);
export const rockGullies = gullies(outline, { seed: 89, every: 3, length: [20, 70], lean: -0.2 });

const rockBox = { x: 540, y: 140, width: 960, height: 300 };
export const rockShards = shards(rockBox, { count: 600, seed: 91, size: [4, 18] });
export const rockShade = blooms(rockBox, { count: 14, seed: 93, size: [30, 70] });
export const rockWarmth = blooms(
  { x: 560, y: 300, width: 900, height: 120 },
  { count: 9, seed: 95, size: [40, 90] },
);

export interface SceneLayerDepth {
  depth: number;
  relay: RelayKind;
}

export const LAYERS = {
  murkHigh: { depth: 1, relay: 'still' },
  murkLow: { depth: 2, relay: 'still' },
  sky: { depth: 3, relay: { z: 3.2, compact: 2.6 } },
  far: { depth: 6, relay: { z: 2.6 } },
  mistFar: { depth: 8, relay: { z: 2.2, compact: 2.6 } },
  mid: { depth: 10, relay: { z: 1.6, compact: 1.25 } },
  volcano: { depth: 16, relay: { z: 1.25 } },
  ground: { depth: 24, relay: 'still' },
} as const satisfies Record<string, SceneLayerDepth>;
