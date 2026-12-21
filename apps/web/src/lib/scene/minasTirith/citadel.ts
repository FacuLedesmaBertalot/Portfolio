import {
  arch,
  battlement,
  groupFaces,
  rect,
  type Face,
  type Faces,
} from '@/lib/scene/minasTirith/faces';
import { tower } from '@/lib/scene/minasTirith/towers';
import { polyline, type Point } from '@/lib/scene/sceneGeometry';
import { paths } from '@/lib/scene/stone/carve';

const AXIS = 934;

interface Stage {
  half: number;
  top: number;
  foot: number;
  pinnacle: number;
}

const STAGES: readonly Stage[] = [
  { half: 7, top: 146, foot: 176, pinnacle: 0 },
  { half: 11, top: 174, foot: 206, pinnacle: 11 },
  { half: 15.5, top: 204, foot: 246, pinnacle: 14 },
  { half: 20, top: 244, foot: 304, pinnacle: 17 },
];
const NEEDLE = { top: 84, half: 7 } as const;

const needle: Point[] = [
  [AXIS - NEEDLE.half, 146],
  [AXIS - 2.2, 118],
  [AXIS, NEEDLE.top],
  [AXIS + 2.2, 118],
  [AXIS + NEEDLE.half, 146],
];

function pinnacle(x: number, top: number, rise: number): Point[] {
  return [
    [x - 2, top + 8],
    [x - 1.6, top],
    [x, top - rise],
    [x + 1.6, top],
    [x + 2, top + 8],
  ];
}

function stageFaces({ half, top, foot, pinnacle: rise }: Stage): Face[] {
  const box = { x: AXIS - half, width: half * 2, top, foot };
  const spikes =
    rise === 0
      ? []
      : [-1, -0.36, 0.36, 1].map((across): Face => ({
          tone: 'white',
          line: pinnacle(AXIS + across * half, top, rise),
        }));
  return [
    { tone: 'white', line: rect(box) },
    { tone: 'pale', line: rect({ ...box, width: half * 0.72 }) },
    { tone: 'white', line: battlement({ ...box, x: box.x - 1.5, width: box.width + 3 }, 2.4) },
    ...spikes,
  ];
}

const windows = STAGES.flatMap(({ half, top, foot }) =>
  [-0.14, 0.44].map((across) => {
    const width = Math.max(1.5, half * 0.13);
    return arch({ x: AXIS + across * half, width, top: top + 9, foot: foot - 9 });
  }),
);

export interface WhiteTower {
  faces: Faces;
  windows: string;
  ribs: string;
}

export const whiteTower: WhiteTower = {
  faces: groupFaces([
    { tone: 'white', line: needle },
    { tone: 'pale', line: [needle[0], needle[1], needle[2], [AXIS - 0.4, 146]] },
    ...STAGES.flatMap(stageFaces),
  ]),
  windows: paths(windows),
  ribs: STAGES.flatMap(({ half, top, foot }) =>
    [0.16, 0.78].map((across) =>
      polyline([
        [AXIS + across * half, top + 3],
        [AXIS + across * half, foot],
      ]),
    ),
  ).join(''),
};

const court = [
  tower({ x: 890, width: 13, top: 236, foot: 300, crown: 'cone', flare: 2 }),
  tower({ x: 966, width: 15, top: 240, foot: 300, crown: 'battlement', flare: 2.4 }),
  tower({ x: 906, width: 22, top: 268, foot: 302, crown: 'gable' }),
  tower({ x: 950, width: 18, top: 262, foot: 302, crown: 'gable' }),
];

export const courtyard = {
  faces: groupFaces(court.flatMap(({ faces }) => faces)),
  windows: paths(court.flatMap((shape) => shape.windows)),
};
