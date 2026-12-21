import { WASH_FLOOR, LAND_FRAME } from '@/lib/scene/minasTirith/view';
import {
  closed,
  points,
  polyline,
  ridge,
  roughen,
  washSpan,
  type Point,
} from '@/lib/scene/sceneGeometry';
import { blooms, gullies, hatch, shards } from '@/lib/scene/sceneStrokes';
import { picker } from '@/lib/scene/stone/carve';

const DEPTH = 4;
const SEGMENTS = 2 ** DEPTH;

interface Slope {
  text: string;
  amplitude: number;
  seed: number;
  reach: readonly [number, number];
}

const isPeak = (line: readonly Point[], index: number) =>
  index > 0 &&
  index < line.length - 1 &&
  line[index][1] < line[index - 1][1] &&
  line[index][1] <= line[index + 1][1];

function valleyBefore(line: readonly Point[], peak: number): number {
  let index = peak;
  while (index > 0 && line[index - 1][1] > line[index][1]) index -= 1;
  return index;
}

function mountain({ text, amplitude, seed, reach }: Slope) {
  const keys = points(text);
  const line = roughen(keys, { depth: DEPTH, amplitude, seed });
  const pick = picker(seed + 1);
  const peaks = keys.flatMap((_, index) => (isPeak(keys, index) ? [index] : []));
  const shades = peaks.map((peak) => {
    const valley = valleyBefore(keys, peak);
    const drop = pick(...reach);
    const [x, y] = keys[peak];
    const [vx, vy] = keys[valley];
    const spine: Point[] = [
      [x, y],
      [x + drop * 0.12, y + drop * 0.3],
      [x - drop * 0.06, y + drop * 0.58],
      [x + drop * 0.1, y + drop],
    ];
    const hem: Point[] = [
      [x + drop * 0.1, y + drop],
      [(x + vx) / 2, y + drop * 0.72],
      [vx, vy],
    ];
    return closed([
      ...line.slice(valley * SEGMENTS, peak * SEGMENTS + 1),
      ...roughen(spine, { depth: 3, amplitude: amplitude * 1.6, seed: seed + peak }),
      ...roughen(hem, { depth: 3, amplitude: amplitude * 2, seed: seed + peak + 50 }),
    ]);
  });
  return {
    line,
    body: ridge(line, LAND_FRAME),
    edge: polyline(line),
    shades: shades.join(''),
    wash: washSpan(line, WASH_FLOOR),
  };
}

export const farRange = mountain({
  text: `-2400,430 -1800,350 -1300,420 -900,330 -620,420 -420,350 -300,410 -190,330 -90,400 10,318
    70,362 130,300 210,372 270,340 356,372 430,318 500,400 620,420 1500,360 1760,250 1900,330
    2080,230 2300,340 2700,260 3200,370 4000,320`,
  amplitude: 26,
  seed: 1401,
  reach: [70, 130],
});

export const foothills = mountain({
  text: `-2400,640 -300,640 180,636 300,606 372,566 430,580 500,520 566,548 640,500 720,560 1080,560
    1150,500 1206,446 1262,496 1320,470 1386,404 1450,470 1530,436 1610,500 1700,450 1800,520
    1960,480 2140,560 2500,610 4000,640`,
  amplitude: 22,
  seed: 1447,
  reach: [90, 160],
});

export const mindolluin = mountain({
  text: `-2400,600 -400,606 120,600 250,590 330,540 420,486 480,440 540,404 610,350 668,300 724,262
    786,300 850,320 960,300 1010,262 1052,210 1092,96 1120,150 1158,128 1204,214 1246,190 1290,140
    1340,186 1398,150 1450,232 1520,196 1596,270 1680,232 1790,330 1920,292 2060,400 2240,430
    2600,540 4000,600`,
  amplitude: 24,
  seed: 1409,
  reach: [170, 260],
});

const slopes = { x: 260, y: 240, width: 1560, height: 360 };
export const slopeShards = shards(slopes, { count: 300, seed: 1423, size: [6, 26] });
export const slopeHatch = hatch(slopes, { count: 130, seed: 1427, lean: -0.5, length: [10, 28] });
export const slopeGullies = gullies(mindolluin.line, {
  seed: 1429,
  every: 5,
  length: [30, 130],
  lean: 0.16,
});
export const slopeWarmth = blooms(
  { x: 1180, y: 470, width: 620, height: 130 },
  { count: 16, seed: 1433, size: [30, 80] },
);
export const footGullies = gullies(foothills.line, {
  seed: 1439,
  every: 5,
  length: [20, 70],
  lean: 0.2,
});
