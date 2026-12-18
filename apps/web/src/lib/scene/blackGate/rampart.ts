import { polyline, type Point } from '@/lib/scene/sceneGeometry';
import { paths, picker } from '@/lib/scene/stone/carve';

const NEAR = { x: 560, top: 430, bottom: 690 } as const;
const VANISH = { x: 21, y: 480 } as const;
const RECEDE = 1.778;
const WALL = { from: -0.26, to: 1 } as const;
const GATEHOUSE = { from: 0.23, to: 0.57, top: -0.3 } as const;
const DOORS = { from: 0.29, middle: 0.39, to: 0.515, top: -0.06 } as const;

interface Panel {
  from: number;
  to: number;
  top: number;
  bottom: number;
}

function at(along: number, down: number): Point {
  const scale = 1 / (1 + along * RECEDE);
  const top = VANISH.y + (NEAR.top - VANISH.y) * scale;
  const bottom = VANISH.y + (NEAR.bottom - VANISH.y) * scale;
  return [VANISH.x + (NEAR.x - VANISH.x) * scale, top + (bottom - top) * down];
}

const panel = ({ from, to, top, bottom }: Panel): Point[] => [
  at(to, bottom),
  at(to, top),
  at(from, top),
  at(from, bottom),
];

const steps = (count: number) => Array.from({ length: count }, (_, index) => index / count);
const rail = (down: number, from: number, to: number) => polyline([at(from, down), at(to, down)]);
const rails = (downs: readonly number[], from: number, to: number) =>
  downs.map((down) => rail(down, from, to)).join('');
const post = (along: number, top: number, bottom: number) =>
  polyline([at(along, top), at(along, bottom)]);

function merlons({ from, to, top }: Omit<Panel, 'bottom'>, count: number): Point[][] {
  const size = (to - from) / count;
  return steps(count).map((share) => {
    const start = from + share * (to - from);
    return [
      at(start, top + 0.01),
      at(start, top - 0.06),
      at(start + size * 0.3, top - 0.1),
      at(start + size * 0.6, top - 0.06),
      at(start + size * 0.6, top + 0.01),
    ];
  });
}

const BUTTRESSES = steps(20)
  .map((share) => WALL.from + share * (WALL.to - WALL.from))
  .filter((along) => along < GATEHOUSE.from - 0.02 || along > GATEHOUSE.to + 0.005);

const buttress = (along: number): Point[] => [
  at(along + 0.017, 1.02),
  at(along + 0.014, 0.1),
  at(along + 0.007, -0.02),
  at(along, 0.1),
  at(along - 0.003, 1.02),
];

const cast = (along: number): Point[] => [
  at(along, 0.1),
  at(along - 0.014, 0.2),
  at(along - 0.018, 1),
  at(along - 0.003, 1),
];

function masonryJoints(): string {
  const pick = picker(839);
  return Array.from({ length: 170 }, () => {
    const along = pick(WALL.from, WALL.to - 0.03);
    return rail(pick(0.06, 0.98), along, along + pick(0.008, 0.022));
  }).join('');
}

export const rampart = {
  face: paths([panel({ ...WALL, top: 0, bottom: 1 })]),
  foot: paths([panel({ ...WALL, top: 0.8, bottom: 1 })]),
  merlons: paths(merlons({ ...WALL, top: 0 }, 64)),
  buttresses: paths(BUTTRESSES.map(buttress)),
  cast: paths(BUTTRESSES.map(cast)),
  lights: BUTTRESSES.map((along) => polyline(buttress(along).slice(0, 3))).join(''),
  courses: rails([0.04, 0.1, 0.46, 0.8], WALL.from, WALL.to),
  joints: masonryJoints(),
};

const PIERS: readonly Panel[] = [
  [GATEHOUSE.from, DOORS.from - 0.012],
  [DOORS.to + 0.012, GATEHOUSE.to],
].map(([from, to]) => ({ from, to, top: GATEHOUSE.top - 0.12, bottom: 1.03 }));

const RIBS = [...steps(7), 1].flatMap((share) => [
  DOORS.from + share * (DOORS.middle - DOORS.from),
  DOORS.middle + share * (DOORS.to - DOORS.middle),
]);

export const gate = {
  house: paths([panel({ ...GATEHOUSE, bottom: 1 })]),
  merlons: paths([...merlons(GATEHOUSE, 12), ...PIERS.flatMap((pier) => merlons(pier, 3))]),
  piers: paths(PIERS.map(panel)),
  pierLights: PIERS.map(({ to, top }) => post(to, top, 1)).join(''),
  lintel: paths([panel({ ...DOORS, top: -0.13, bottom: DOORS.top })]),
  doors: paths([panel({ ...DOORS, bottom: 1 })]),
  ribs: RIBS.map((along) => post(along, DOORS.top, 1)).join(''),
  bands: rails([0.06, 0.3, 0.34, 0.62, 0.66, 0.92], DOORS.from, DOORS.to),
  seam: post(DOORS.middle, DOORS.top + 0.02, 0.99),
  courses: rails([-0.24, -0.18], GATEHOUSE.from, GATEHOUSE.to),
};
