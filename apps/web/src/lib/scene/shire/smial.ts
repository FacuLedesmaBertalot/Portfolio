import { fringe } from '@/lib/scene/foliage/sward';
import { rolling, smooth } from '@/lib/scene/shapes/rolling';
import { courses, oval, wedges } from '@/lib/scene/shire/masonry';
import { closed, points, type Point } from '@/lib/scene/sceneGeometry';

const FULL_TURN = Math.PI * 2;

export const DOOR: Point = [1190, 690];
const OPENING = 112;
const LEAF = { x: DOOR[0] + OPENING * 0.5, rx: OPENING * 0.5 } as const;

function facade(brow: string, foot: number, seed: number) {
  const line = rolling(brow, { seed, amplitude: 4 });
  const first = line[0];
  const last = line[line.length - 1];
  const sunk = line.map(([x, y]): Point => [x + 7, y + 26]);
  return {
    body: closed([[first[0], foot], ...line, [last[0], foot]]),
    shade: closed([...line, ...sunk.toReversed()]),
    fringe: fringe(line, { drop: [8, 26], step: 8, seed: seed + 5 }),
  };
}

export const front = facade(
  `878,836 886,770 912,716 960,676 1010,640 1050,588 1100,538 1190,508 1284,532 1340,590 1368,676
   1384,760 1392,836`,
  848,
  3203,
);
export const frontStone = courses({
  x: [870, 1400],
  y: [520, 850],
  tall: 27,
  long: [38, 74],
  seed: 3209,
});

export const door = {
  arch: wedges(DOOR, {
    inner: 134,
    outer: 168,
    turn: [Math.PI * 0.86, Math.PI * 2.14],
    count: 17,
    seed: 3217,
  }),
  frame: oval(DOOR, 134),
  frameLight: oval([DOOR[0] - 1.5, DOOR[1] - 2], 126),
  opening: oval(DOOR, OPENING),
  passage: oval([DOOR[0] - 26, DOOR[1] + 4], 66, 84),
  passageBack: oval([DOOR[0] - 38, DOOR[1] + 6], 36, 50),
  leafEdge: oval([LEAF.x - 9, DOOR[1]], LEAF.rx, OPENING),
  leaf: oval([LEAF.x, DOOR[1]], LEAF.rx, OPENING),
  planks: [-0.6, -0.22, 0.18, 0.58]
    .map((share) => {
      const x = LEAF.x + LEAF.rx * share;
      const half = OPENING * Math.sqrt(1 - share * share);
      return `M${String(Math.round(x))} ${String(Math.round(DOOR[1] - half))}V${String(Math.round(DOOR[1] + half))}`;
    })
    .join(''),
  knob: [LEAF.x - 4, DOOR[1]] as Point,
  step: closed(points('1096,820 1284,820 1304,838 1310,856 1072,856 1078,838')),
  stepEdge: 'M1078 838H1304',
};

function roundWindow(center: Point, radius: number, seed: number) {
  const [x, y] = center;
  return {
    key: String(x),
    arch: wedges(center, {
      inner: radius + 7,
      outer: radius + 20,
      turn: [0, FULL_TURN],
      count: 13,
      seed,
    }),
    frame: oval(center, radius + 7),
    glass: oval(center, radius),
    bars: `M${String(x)} ${String(y - radius)}v${String(radius * 2)}M${String(x - radius)} ${String(y)}h${String(radius * 2)}`,
    glint: closed(
      smooth([
        [x - radius * 0.7, y - radius * 0.1],
        [x - radius * 0.2, y - radius * 0.74],
        [x + radius * 0.1, y - radius * 0.7],
        [x - radius * 0.5, y + radius * 0.2],
        [x - radius * 0.7, y - radius * 0.1],
      ]),
    ),
  };
}

export const annex = facade(
  `588,846 596,800 624,764 670,736 716,726 760,744 790,784 800,846`,
  850,
  3221,
);
export const annexStone = courses({
  x: [580, 810],
  y: [738, 850],
  tall: 22,
  long: [32, 58],
  seed: 3229,
});
export const windows = [roundWindow([968, 756], 32, 3251), roundWindow([698, 794], 29, 3253)];

function chimney([x, foot]: Point, width: number, height: number) {
  const half = width / 2;
  const top = foot - height;
  const cap = width * 0.14;
  const lines = courses({
    x: [x - half, x + half],
    y: [top + 6, foot - 8],
    tall: height / 7,
    long: [width * 0.24, width * 0.42],
    seed: 3257 + Math.round(x),
  });
  return {
    key: String(x),
    stack: closed([
      [x - half * 1.06, foot + 12],
      [x - half, top],
      [x + half, top],
      [x + half * 1.06, foot + 12],
    ]),
    shade: closed([
      [x + half * 0.3, foot + 12],
      [x + half * 0.26, top],
      [x + half, top],
      [x + half * 1.06, foot + 12],
    ]),
    cap: closed([
      [x - half - cap, top + 4],
      [x - half - cap * 0.8, top - 8],
      [x + half + cap * 0.8, top - 8],
      [x + half + cap, top + 4],
    ]),
    pot: oval([x, top - 8], half * 0.72, 5),
    lines: lines.joints,
    stones: lines.stones,
    mouth: [x, top - 12] as Point,
  };
}

export const chimneys = [chimney([1392, 366], 58, 96), chimney([1556, 322], 42, 70)];

export const hearths = [
  { x: 1150, y: 700, rx: 190, ry: 190 },
  { x: 968, y: 756, rx: 86, ry: 86 },
  { x: 698, y: 794, rx: 78, ry: 78 },
] as const;
export const floorGlow = { x: 1130, y: 912, rx: 260, ry: 78 } as const;
