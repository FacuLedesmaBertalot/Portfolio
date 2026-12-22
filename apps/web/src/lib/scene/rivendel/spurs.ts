import { pierSites } from '@/lib/scene/rivendel/bridge';
import { closed, roughen, type Point } from '@/lib/scene/sceneGeometry';
import { blooms } from '@/lib/scene/sceneStrokes';

interface SpurSite {
  x: number;
  foot: number;
  half: number;
}

const sites: readonly SpurSite[] = [
  { x: 852, foot: 694, half: 40 },
  ...pierSites.map(({ x, foot }) => ({ x, foot, half: 17 })),
  { x: 1282, foot: 684, half: 50 },
];

const FLOOR = 1040;
const DEEP = 1420;

function spur({ x, foot, half }: SpurSite, index: number) {
  const seed = 2203 + index * 7;
  const drop = FLOOR - foot;
  const left: Point[] = [
    [x - half - 16, FLOOR],
    [x - half - 11, foot + drop * 0.5],
    [x - half - 6, foot + drop * 0.16],
    [x - half, foot],
  ];
  const right: Point[] = [
    [x + half, foot],
    [x + half + 5, foot + drop * 0.14],
    [x + half + 12, foot + drop * 0.46],
    [x + half + 18, FLOOR],
  ];
  const core: Point[] = [
    [x + half * 0.3, FLOOR],
    [x + half * 0.5, foot + drop * 0.5],
    [x + half * 0.2, foot + drop * 0.2],
    [x + half * 0.5, foot],
  ];
  const rough = (line: Point[], offset: number) =>
    roughen(line, { depth: 3, amplitude: 15, seed: seed + offset });
  const east = rough(right, 1);
  return {
    body: closed([[x - half - 24, DEEP], ...rough(left, 0), ...east, [x + half + 26, DEEP]]),
    shade: closed([[x + half * 0.2, DEEP], ...rough(core, 2), ...east, [x + half + 26, DEEP]]),
    moss: blooms(
      { x: x - half * 0.9, y: foot + 6, width: half * 1.3, height: drop * 0.36 },
      { count: 9, seed, size: [4, 11] },
    ),
  };
}

const shapes = sites.map(spur);

export const spurs = {
  body: shapes.map(({ body }) => body).join(''),
  shade: shapes.map(({ shade }) => shade).join(''),
  moss: shapes.map(({ moss }) => moss).join(''),
};
