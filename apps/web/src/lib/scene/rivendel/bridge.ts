import { lancet, mix, rect, type Box } from '@/lib/scene/rivendel/curves';
import { lacePost, laceVault } from '@/lib/scene/rivendel/lace';
import { building, face, stroke, type Mark } from '@/lib/scene/rivendel/marks';
import { arcadeWall, balcony, masonry } from '@/lib/scene/rivendel/stonework';
import type { Point } from '@/lib/scene/sceneGeometry';

const DECK = { from: 846, to: 1262, y: 566, foot: 577 } as const;
const BAYS = 6;
const STUB = 15;
const STEP = (DECK.to - DECK.from - STUB) / BAYS;
const LACE = { spring: 528, rise: 56 } as const;
const PIER_FEET = [690, 676, 694, 682, 672] as const;
const SPANDREL = 618;

const joints = Array.from({ length: BAYS + 1 }, (_, index) => DECK.from + STUB / 2 + STEP * index);
export const pierSites = PIER_FEET.map((foot, index) => ({ x: joints[index + 1], foot }));

function pier(x: number, foot: number): Mark[] {
  const top = SPANDREL - 6;
  const edge = (across: number): readonly [Point, Point] => [
    [x + 7.5 * across, top],
    [x + 13 * across, foot],
  ];
  const facet = (from: number, to: number) => [...edge(from), ...edge(to).toReversed()];
  const courses = [0.22, 0.4, 0.57, 0.73, 0.88].map((share) => [
    mix(...edge(-1), share),
    mix(...edge(1), share),
  ]);
  const block = (half: number, from: number, to: number) =>
    rect({ x: x - half, width: half * 2, top: from, foot: to });
  return [
    face('stone', facet(-1, 0.35)),
    face('stoneShade', facet(0.35, 1)),
    stroke('ink', ...courses, [...edge(-0.35)]),
    face('stone', block(11, top - 3, top + 3), block(9, top + 5, top + 9)),
    face('stone', block(16, foot - 10, foot + 3), block(14, foot - 15, foot - 9)),
  ];
}

const underArches: Mark[] = [
  face(
    'stone',
    arcadeWall({
      x: DECK.from,
      width: DECK.to - DECK.from,
      top: DECK.foot - 2,
      foot: SPANDREL,
      bays: BAYS,
      column: STUB,
      band: 5,
      round: true,
    }),
  ),
];

function abutment(box: Box, seed: number): Mark[] {
  const { x, width, top, foot } = box;
  const door = { x: x + width * 0.3, width: width * 0.36, top: top + 24, foot: foot - 18 };
  return [
    face('stone', rect(box)),
    ...masonry(box, seed),
    face('stoneShade', rect({ ...box, x: x + width * 0.82, width: width * 0.18 })),
    face('stone', lancet({ ...door, x: door.x - 4, width: door.width + 8, top: door.top - 6 })),
    face('hollow', lancet(door)),
    face('stone', rect({ x: x - 4, width: width + 8, top, foot: top + 7 })),
    face('stone', rect({ x: x - 5, width: width + 10, top: foot - 9, foot })),
  ];
}

const vaults = joints
  .slice(0, BAYS)
  .flatMap((x) => laceVault({ x, width: STEP, foot: DECK.y, ...LACE }));

export const bridge = building('bridge', [
  ...pierSites.flatMap(({ x, foot }) => pier(x, foot)),
  ...underArches,
  ...abutment({ x: 826, width: 56, top: DECK.foot, foot: 700 }, 2617),
  ...abutment({ x: 1240, width: 78, top: DECK.foot, foot: 690 }, 2621),
  face('wall', rect({ x: DECK.from - 24, width: 500, top: DECK.y, foot: DECK.foot })),
  stroke('ink', [
    [DECK.from - 24, DECK.y + 4],
    [DECK.from + 476, DECK.y + 4],
  ]),
  ...vaults,
  ...joints.map((x) => lacePost(x, LACE.spring, DECK.y)),
  ...balcony({ x: DECK.from, width: DECK.to - DECK.from, top: DECK.y - 12, foot: DECK.y }).slice(2),
]);
