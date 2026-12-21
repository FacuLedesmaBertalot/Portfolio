import {
  lancet,
  pointedArc,
  rect,
  ring,
  roundArc,
  scallops,
  type Arc,
  type Box,
} from '@/lib/scene/rivendel/curves';
import { face, stroke, type FaceTone, type Mark } from '@/lib/scene/rivendel/marks';
import type { Point } from '@/lib/scene/sceneGeometry';
import { picker } from '@/lib/scene/stone/carve';

export interface ArcadeSite extends Box {
  bays: number;
  column: number;
  band: number;
  round?: boolean;
}

const range = (count: number) => Array.from({ length: count }, (_, index) => index);

export function arcadeBays({ x, width, top, foot, bays, column, band }: ArcadeSite) {
  const step = (width - column) / bays;
  return range(bays).map((index) => ({
    x: x + column + step * index,
    width: step - column,
    top: top + band,
    foot,
  }));
}

export function arcadeWall(site: ArcadeSite): Point[] {
  const { x, width, top, foot, round = false } = site;
  const draw = round ? roundArc : pointedArc;
  const openings = arcadeBays(site)
    .toReversed()
    .flatMap((bay): Point[] => {
      const rise = Math.min(bay.width * (round ? 0.5 : 0.95), (foot - bay.top) * 0.6);
      const arc: Arc = { x: bay.x, width: bay.width, spring: bay.top + rise, rise };
      return [[bay.x + bay.width, foot], ...draw(arc).toReversed(), [bay.x, foot]];
    });
  return [[x, foot], [x, top], [x + width, top], [x + width, foot], ...openings];
}

function leading({ x, width, top, foot }: Box): Point[][] {
  const panes = Math.max(2, Math.round(width / 6));
  const bars = range(panes - 1).map((index): Point[] => {
    const at = x + (width / panes) * (index + 1);
    return [
      [at, top],
      [at, foot],
    ];
  });
  const transom = top + (foot - top) * 0.44;
  const still = top + (foot - top) * 0.76;
  return [
    ...bars,
    [
      [x, transom],
      [x + width, transom],
    ],
    [
      [x, still],
      [x + width, still],
    ],
  ];
}

export function arcade(site: ArcadeSite, tone: FaceTone = 'wall'): Mark[] {
  const { x, width, top, foot, column } = site;
  const step = (width - column) / site.bays;
  const lit = arcadeBays(site).filter((_, index) => index % 3 !== 1);
  const lamps = arcadeBays(site)
    .filter((bay, index) => index % 3 === 1 && bay.width > 9)
    .map((bay): Point => [bay.x + bay.width / 2, bay.top + (foot - bay.top) * 0.32]);
  const spring = top + site.band + Math.min((step - column) * 0.7, (foot - top) * 0.42);
  const capitals = range(site.bays + 1).map((index): Point[] => {
    const middle = x + column / 2 + step * index;
    return [
      [middle - column * 0.95, spring],
      [middle + column * 0.95, spring],
    ];
  });
  return [
    face('hollow', rect(site)),
    face('glow', ...lit.map((bay) => rect({ ...bay, foot: foot - (foot - bay.top) * 0.08 }))),
    stroke('lead', ...lit.flatMap(leading)),
    stroke(
      'back',
      ...lamps.map(([at, y]): Point[] => [
        [at, top + site.band],
        [at, y],
      ]),
    ),
    face('lamp', ...lamps.map((at) => ring(at, 2.2))),
    face(tone, arcadeWall(site)),
    stroke('fine', ...capitals),
    stroke('ink', [
      [x, top + site.band * 0.45],
      [x + width, top + site.band * 0.45],
    ]),
  ];
}

export function balcony({ x, width, top, foot }: Box): Mark[] {
  const count = Math.round(width / 5);
  const bars = range(count - 1).map((index): Point[] => {
    const at = x + (width / count) * (index + 1);
    return [
      [at, top + 2.4],
      [at, foot - 2.4],
    ];
  });
  const newels = range(Math.max(2, Math.round(width / 38)) + 1).map((index, _, all): Point[] => {
    const at = x + (width / (all.length - 1)) * index;
    return [
      [at, top - 2.6],
      [at, foot],
    ];
  });
  return [
    face('wallShade', scallops(x + 2, x + width - 2, { y: foot, size: 7 })),
    face('hollow', rect({ x, width, top, foot })),
    stroke('fine', ...bars),
    stroke(
      'rib',
      ...newels,
      [
        [x - 2, top],
        [x + width + 2, top],
      ],
      [
        [x - 2, foot],
        [x + width + 2, foot],
      ],
    ),
  ];
}

export function masonry(box: Box, seed: number, course = 9): Mark[] {
  const pick = picker(seed);
  const rows = Math.max(1, Math.round((box.foot - box.top) / course));
  const height = (box.foot - box.top) / rows;
  const joints: Point[][] = [];
  const dark: Point[][] = [];
  range(rows).forEach((row) => {
    const top = box.top + row * height;
    if (row > 0)
      joints.push([
        [box.x, top],
        [box.x + box.width, top],
      ]);
    let x = box.x + pick(4, 16);
    while (x < box.x + box.width - 3) {
      const next = Math.min(x + pick(9, 21), box.x + box.width);
      joints.push([
        [x, top],
        [x, top + height],
      ]);
      if (pick(0, 1) < 0.2) dark.push(rect({ x, width: next - x, top, foot: top + height }));
      x = next;
    }
  });
  return [face('tile', ...dark), stroke('ink', ...joints)];
}

export function traceried(box: Box, mullions = 2): Mark[] {
  const { x, width, top, foot } = box;
  const rise = Math.min(width * 1.15, (foot - top) * 0.62);
  const bar = width / (mullions + 1);
  const spring = top + rise;
  const heads = range(mullions + 1).map((index) =>
    pointedArc({ x: x + bar * index, width: bar, spring: spring + bar * 0.4, rise: bar * 1.05 }),
  );
  const posts = range(mullions).map((index): Point[] => [
    [x + bar * (index + 1), foot],
    [x + bar * (index + 1), spring + bar * 0.4],
  ]);
  return [
    face('wall', lancet({ x: x - 3, width: width + 6, top: top - 5, foot })),
    face('glow', lancet(box)),
    stroke('fine', ...heads, ...posts, [
      [x + width / 2, spring - rise * 0.98],
      [x + width / 2, spring - bar * 0.5],
    ]),
  ];
}
