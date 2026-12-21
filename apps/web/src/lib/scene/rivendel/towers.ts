import { lancet, leafTip, type Box } from '@/lib/scene/rivendel/curves';
import { face, stroke, type Mark } from '@/lib/scene/rivendel/marks';
import { arcade, traceried } from '@/lib/scene/rivendel/stonework';
import { drum, gableCrown, niches, skirt, spire } from '@/lib/scene/rivendel/turrets';
import type { Point } from '@/lib/scene/sceneGeometry';

export interface TowerSite {
  axis: number;
  half: number;
  tip: number;
  foot: number;
}

export function octagonTower({ axis, half, tip, foot }: TowerSite): Mark[] {
  const height = foot - tip;
  const y = (share: number) => tip + height * share;
  const chapel = { axis, half: half * 0.84, top: y(0.48), foot: y(0.7) };
  const lantern = { axis, half: half * 0.4, top: y(0.24), foot: y(0.35) };
  return [
    ...drum({ axis, half, top: y(0.77), foot }),
    ...niches({ axis, half, top: y(0.82), foot: y(0.94) }),
    ...drum(chapel),
    ...niches({ ...chapel, top: y(0.53) }),
    ...skirt({ axis, narrow: half * 0.84, wide: half * 1.16, top: y(0.69), foot: y(0.78) }),
    ...drum({ axis, half: half * 0.52, top: y(0.38), foot: y(0.5) }),
    ...gableCrown({ axis, half: half * 0.86, top: y(0.42), foot: y(0.52) }),
    ...spire({ axis, half: half * 0.44, top: tip, foot: y(0.26) }),
    ...drum(lantern),
    ...niches({ ...lantern, top: y(0.26) }),
    ...gableCrown({ ...lantern, half: half * 0.42, top: y(0.18), foot: y(0.26) }),
    ...skirt({ axis, narrow: half * 0.4, wide: half * 0.66, top: y(0.34), foot: y(0.4) }),
  ];
}

export function belvedere({ axis, half, tip, foot }: TowerSite, tiers: number): Mark[] {
  const height = foot - tip;
  const crown = tip + height * 0.24;
  const step = (foot - crown) / tiers;
  const floors = Array.from({ length: tiers }, (_, index): Mark[] => {
    const wide = half * (0.62 + (0.38 * (index + 1)) / tiers);
    const top = crown + step * index;
    const room = { axis, half: wide, top: top + step * 0.2, foot: top + step };
    return [
      ...drum(room),
      ...niches({ ...room, top: top + step * 0.32, foot: top + step * 0.84 }),
      ...skirt({
        axis,
        narrow: wide * 0.66,
        wide: wide * 1.2,
        top: top - 1,
        foot: top + step * 0.22,
      }),
    ];
  });
  return [
    ...spire({ axis, half: half * 0.52, top: tip, foot: crown }),
    ...gableCrown({ axis, half: half * 0.52, top: crown - height * 0.08, foot: crown + 2 }),
    ...floors.flat(),
  ];
}

function aedicule({ x, width, top, foot }: Box): Mark[] {
  const middle = x + width / 2;
  const opening = {
    x: x + width * 0.3,
    width: width * 0.4,
    top: top + width * 0.85,
    foot: top + (foot - top) * 0.66,
  };
  return [
    face('wall', lancet({ x, width, top, foot })),
    face('glow', lancet(opening)),
    stroke(
      'ink',
      lancet({ x: x + width * 0.18, width: width * 0.64, top: top + width * 0.5, foot }),
    ),
    stroke('fine', [
      [middle, top],
      [middle, top - width * 0.5],
    ]),
    stroke('ink', [
      [x, foot],
      [x + width, foot],
    ]),
  ];
}

export function dormer(box: Box): Mark[] {
  const { x, width, top, foot } = box;
  const window = {
    x: x + width * 0.2,
    width: width * 0.6,
    top: top + width * 0.42,
    foot: foot - 4,
  };
  const middle = x + width / 2;
  return [
    face('wallShade', lancet({ ...box, x: x + 4 })),
    face('wall', lancet(box)),
    face('glow', lancet(window)),
    stroke(
      'fine',
      lancet(window),
      [
        [middle, window.top],
        [middle, window.foot],
      ],
      [
        [middle, top],
        [middle, top - 8],
      ],
    ),
  ];
}

const NICHES: readonly (readonly [across: number, width: number, top: number, foot: number])[] = [
  [-0.78, 0.26, 0.08, 0.34],
  [-0.64, 0.3, 0.2, 0.46],
  [0.68, 0.26, 0.24, 0.46],
  [-0.96, 0.28, 0.3, 0.54],
  [0.9, 0.24, 0.34, 0.54],
  [-0.72, 0.32, 0.4, 0.74],
  [0.72, 0.32, 0.42, 0.74],
  [-1.02, 0.28, 0.5, 0.74],
  [1.02, 0.28, 0.52, 0.74],
];

export function portal({ axis, half, tip, foot }: TowerSite): Mark[] {
  const y = (share: number) => tip + (foot - tip) * share;
  const window = { x: axis - half * 0.52, width: half * 1.04, top: y(0.3), foot: y(0.74) };
  const jamb = (x: number, width: number): Box => ({ x, width, top: y(0.74), foot });
  const lintel: Point[] = [
    [axis - half * 1.2, y(0.74)],
    [axis + half * 1.2, y(0.74)],
  ];
  return [
    ...NICHES.flatMap(([across, width, top, base]) =>
      aedicule({
        x: axis + half * (across - width / 2),
        width: half * width,
        top: y(top),
        foot: y(base),
      }),
    ),
    ...traceried(window, 3),
    ...arcade({ ...jamb(axis - half * 1.18, half * 2.36), bays: 3, column: half * 0.2, band: 7 }),
    stroke('rib', lintel),
    ...([-1, 1] as const).map((side) =>
      face('wall', leafTip([axis + side * half * 0.3, y(0.36)], side, 8)),
    ),
  ];
}
