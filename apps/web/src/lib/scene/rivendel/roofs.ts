import { beads, leafTip, mix, swanNeck, type Side } from '@/lib/scene/rivendel/curves';
import { face, stroke, type Mark } from '@/lib/scene/rivendel/marks';
import type { Point } from '@/lib/scene/sceneGeometry';
import { picker } from '@/lib/scene/stone/carve';

export interface RoofSlope {
  front: readonly Point[];
  back: readonly Point[];
  columns: number;
  rows: number;
  seed: number;
}

const range = (count: number) => Array.from({ length: count }, (_, index) => index);

function along(line: readonly Point[], v: number): Point {
  const at = Math.min(line.length - 1.0001, Math.max(0, v * (line.length - 1)));
  const index = Math.floor(at);
  return mix(line[index], line[index + 1], at - index);
}

export function roofSlope({ front, back, columns, rows, seed }: RoofSlope): Mark[] {
  const pick = picker(seed);
  const at = (u: number, v: number) => mix(along(front, v), along(back, v), u);
  const skirt = 1 - 1 / (rows + 1);
  const node = (column: number, row: number) => at(column / columns, (row / rows) * skirt);
  const lattice = range(rows).map((row) =>
    range(columns + 1).map((column) => node(column, row + (column % 2))),
  );
  const mirrored = range(rows).map((row) =>
    range(columns + 1).map((column) => node(column, row + 1 - (column % 2))),
  );
  const diamonds = range(rows - 1).flatMap((row) =>
    range(columns - 1)
      .filter((column) => (column + row) % 2 === 0 && pick(0, 1) < 0.62)
      .map((column) => [
        node(column + 1, row),
        node(column + 2, row + 1),
        node(column + 1, row + 2),
        node(column, row + 1),
      ]),
  );
  const hem = [at(0, skirt), at(1, skirt), at(1, 1), at(0, 1)];
  const teeth = range(columns).flatMap((column) => [
    at(column / columns, 1),
    at((column + 0.5) / columns, skirt + (1 - skirt) * 0.25),
  ]);
  return [
    face('roof', [...front, ...back.toReversed()]),
    face('tile', ...diamonds),
    stroke('ink', ...lattice, ...mirrored),
    face('roofShade', hem),
    stroke('fine', [...teeth, at(1, 1)]),
    stroke('rib', [at(0, 1), at(1, 1)]),
    face('wall', beads(front[0], back[0], 5)),
  ];
}

export function bargeBoard(line: readonly Point[], side: Side, depth: number): Mark[] {
  const end = line[line.length - 1];
  const inner = line.map(([x, y], index): Point => [
    x - side * depth * 0.3,
    y + depth * (1.25 - (index / (line.length - 1)) * 0.55),
  ]);
  const cusps = range(4).map((index) => {
    const [x, y] = along(inner, 0.24 + index * 0.18);
    return [
      [x - side * 4, y - 3],
      [x - side * 1, y + 6],
      [x + side * 5, y + 3],
    ] satisfies Point[];
  });
  return [
    face('wall', ...cusps),
    face('wall', [...line, ...inner.toReversed()]),
    stroke(
      'ink',
      line.map(([x, y], index): Point => mix([x, y], inner[index], 0.55)),
    ),
    face('wall', leafTip(end, side, depth * 1.6)),
  ];
}

export const finial = (at: Point, side: Side, size = 15): Mark =>
  stroke('rib', swanNeck(at, side, size));
