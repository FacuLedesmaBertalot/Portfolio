import { bezier, lancet, leafTip, pointedArc, type Side } from '@/lib/scene/rivendel/curves';
import { face, stroke, type FaceTone, type Mark } from '@/lib/scene/rivendel/marks';
import type { Point } from '@/lib/scene/sceneGeometry';

export interface Drum {
  axis: number;
  half: number;
  top: number;
  foot: number;
}

const FACETS: readonly { from: number; to: number; wall: FaceTone; roof: FaceTone }[] = [
  { from: -1, to: -0.44, wall: 'wall', roof: 'roof' },
  { from: -0.44, to: 0.44, wall: 'wall', roof: 'roof' },
  { from: 0.44, to: 1, wall: 'wallShade', roof: 'roofShade' },
];

export function drum({ axis, half, top, foot }: Drum): Mark[] {
  return FACETS.map(({ from, to, wall }) =>
    face(wall, [
      [axis + half * from, foot],
      [axis + half * from, top],
      [axis + half * to, top],
      [axis + half * to, foot],
    ]),
  );
}

export function niches({ axis, half, top, foot }: Drum): Mark[] {
  return FACETS.map(({ from, to }) => {
    const span = half * (to - from);
    const width = span * 0.56;
    return lancet({ x: axis + half * from + (span - width) / 2, width, top, foot });
  }).flatMap((line) => [face('glow', line), stroke('fine', line)]);
}

export function gableCrown({ axis, half, top, foot }: Drum): Mark[] {
  const order = [FACETS[0], FACETS[2], FACETS[1]];
  return order.flatMap(({ from, to, wall }) => {
    const x = axis + half * from - 0.8;
    const width = half * (to - from) + 1.6;
    const line = pointedArc({ x, width, spring: foot, rise: foot - top });
    const middle = x + width / 2;
    return [
      face(wall, line),
      stroke('fine', [
        [middle, top],
        [middle, top - (foot - top) * 0.3],
      ]),
    ];
  });
}

export interface Skirt {
  axis: number;
  narrow: number;
  wide: number;
  top: number;
  foot: number;
}

export function skirt({ axis, narrow, wide, top, foot }: Skirt): Mark[] {
  const hip = (across: number): Point[] =>
    bezier(
      [
        [axis + narrow * across, top],
        [axis + narrow * across * 1.02, top + (foot - top) * 0.45],
        [axis + (narrow + (wide - narrow) * 0.45) * across, top + (foot - top) * 0.86],
        [axis + wide * across, foot],
      ],
      5,
    );
  return [
    ...FACETS.map(({ from, to, roof }) => face(roof, [...hip(from), ...hip(to).toReversed()])),
    stroke('rib', [
      [axis - wide, foot],
      [axis - wide * 0.44, foot + 1.6],
      [axis + wide * 0.44, foot + 1.6],
      [axis + wide, foot],
    ]),
  ];
}

export function spire({ axis, half, top, foot }: Drum): Mark[] {
  const edge = (across: number): Point[] =>
    bezier(
      [
        [axis, top],
        [axis + half * across * 0.12, top + (foot - top) * 0.45],
        [axis + half * across * 0.44, top + (foot - top) * 0.74],
        [axis + half * across, foot],
      ],
      7,
    );
  return [
    face('roof', [...edge(-1), ...edge(0.3).toReversed()]),
    face('roofShade', [...edge(0.3), ...edge(1).toReversed()]),
    ...([-1, 1] as const).map((side) => face('wall', leafTip([axis + half * side, foot], side, 4))),
    stroke('rib', [
      [axis, top + 2],
      [axis, top - 8],
    ]),
  ];
}

export interface Lily {
  axis: number;
  half: number;
  tip: number;
  base: number;
  foot: number;
}

function shaft({ axis, half, base, foot }: Lily): Mark[] {
  const edge = (across: number): Point[] =>
    bezier(
      [
        [axis + half * 0.62 * across, base - 4],
        [axis + half * 0.5 * across, base + (foot - base) * 0.4],
        [axis + half * 0.6 * across, base + (foot - base) * 0.8],
        [axis + half * 0.92 * across, foot],
      ],
      7,
    );
  const collar = [0.02, 0.09, 0.86].map((share): Point[] => {
    const y = base + (foot - base) * share;
    const wide = half * (share > 0.5 ? 0.78 : 0.62);
    return [
      [axis - wide, y],
      [axis + wide, y],
    ];
  });
  return [
    ...FACETS.map(({ from, to, wall }) => face(wall, [...edge(from), ...edge(to).toReversed()])),
    stroke('rib', ...collar),
  ];
}

function petal({ axis, half, tip, base }: Lily, side: Side): Mark[] {
  const height = base - tip;
  const at = (across: number, up: number): Point => [
    axis + side * half * across,
    base - height * up,
  ];
  const outer = bezier([at(0.4, 0), at(1.3, 0.12), at(1.15, 0.36), at(1.2, 0.52)], 8);
  const inner = bezier([at(0.86, 0.5), at(0.66, 0.34), at(0.5, 0.18), at(0.1, 0)], 8);
  const curl = [at(1.38, 0.575), at(1.72, 0.6), at(2, 0.55), at(1.66, 0.635), at(1.3, 0.64)];
  const vein = bezier([at(0.5, 0.04), at(1, 0.2), at(0.94, 0.38), at(1.04, 0.54)], 7);
  return [
    face(side < 0 ? 'wall' : 'wallShade', [...outer, ...curl, ...inner]),
    stroke('ink', vein),
  ];
}

export function lilyTower(site: Lily): Mark[] {
  const { axis, half, tip, base } = site;
  const height = base - tip;
  const front = (scale: number): Point[] => {
    const point = (across: number, up: number): Point => [
      axis + half * across * scale,
      base - height * (0.06 + up * (0.4 + scale * 0.28)),
    ];
    const right = bezier([point(0.34, 0), point(0.98, 0.2), point(0.6, 0.62), point(0, 1)], 9);
    return [...right, ...right.toReversed().map(([x, y]): Point => [axis * 2 - x, y])];
  };
  const bars = [-0.22, 0, 0.22].map((across): Point[] => [
    [axis + half * across, base - height * 0.08],
    [axis + half * across, base - height * (0.46 - Math.abs(across) * 0.5)],
  ]);
  return [
    ...shaft(site),
    ...spire({ axis, half: half * 0.8, top: tip, foot: base - height * 0.42 }),
    ...petal(site, -1),
    ...petal(site, 1),
    face('wall', front(1)),
    face('glow', front(0.66)),
    stroke('fine', ...bars, front(0.66)),
  ];
}
