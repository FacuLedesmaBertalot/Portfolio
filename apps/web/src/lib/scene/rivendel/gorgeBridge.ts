import { rect } from '@/lib/scene/rivendel/curves';
import { building, face, stroke } from '@/lib/scene/rivendel/marks';
import type { Point } from '@/lib/scene/sceneGeometry';

const GORGE = { from: 1452, to: 1622, y: 634, rise: 22, depth: 15, spring: 726 } as const;
const STEPS = 18;

const shares = Array.from({ length: STEPS + 1 }, (_, index) => index / STEPS);
const road = shares.map((share): Point => [
  GORGE.from + (GORGE.to - GORGE.from) * share,
  GORGE.y - GORGE.rise * 4 * share * (1 - share),
]);
const middle = (GORGE.from + GORGE.to) / 2;
const reach = (GORGE.to - GORGE.from) / 2 - 16;
const vault = GORGE.spring - (GORGE.y - GORGE.rise + GORGE.depth);
const arch = (grow: number) =>
  shares.map((share): Point => [
    middle + Math.cos(Math.PI * share) * (reach + grow),
    GORGE.spring - Math.sin(Math.PI * share) * (vault + grow),
  ]);
const span = arch(0);
const ringStones = arch(8);
const lifted = (by: number) => road.map(([x, y]): Point => [x, y - by]);

export const gorgeBridge = building('gorge-bridge', [
  face('stone', [
    ...road,
    [GORGE.to, GORGE.spring + 30],
    [GORGE.to - 16, GORGE.spring + 30],
    ...span,
    [GORGE.from + 16, GORGE.spring + 30],
    [GORGE.from, GORGE.spring + 30],
  ]),
  face('stoneShade', [...span.map(([x, y]): Point => [x, y - 4]), ...span.toReversed()]),
  face(
    'stone',
    ...[GORGE.from - 4, GORGE.to - 20].map((x) =>
      rect({ x, width: 24, top: GORGE.spring + 22, foot: GORGE.spring + 31 }),
    ),
  ),
  stroke('ink', ringStones, ...span.map((point, index) => [point, ringStones[index]]), lifted(-6)),
  stroke(
    'fine',
    ...road.map(([x, y]): Point[] => [
      [x, y],
      [x, y - 8],
    ]),
  ),
  stroke('rib', lifted(8), lifted(0)),
]);
