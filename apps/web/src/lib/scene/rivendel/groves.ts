import { greatWall } from '@/lib/scene/rivendel/cliffs';
import { crown, type CrownSite } from '@/lib/scene/foliage/crowns';
import { pines, stand, type PineSite } from '@/lib/scene/rivendel/trees';
import { points, type Point } from '@/lib/scene/sceneGeometry';

const between = (line: readonly Point[], from: number, to: number) =>
  line.filter(([x]) => x > from && x < to);

export const crestPines = pines(
  stand(between(greatWall.line, 700, 1420), { count: 74, seed: 2411, height: [18, 42] }),
  2417,
);
export const ledgePines = pines(
  stand(points('300,470 420,430 560,410 640,440 760,400 900,420 1010,470 1130,520 1240,540'), {
    count: 46,
    seed: 2423,
    height: [34, 76],
  }),
  2437,
);

const site = ([x, foot]: Point, height: number): PineSite => ({ x, foot, height });

export const housePines = pines(
  [
    site([600, 556], 84),
    site([742, 566], 96),
    site([516, 628], 74),
    site([592, 646], 96),
    site([672, 660], 92),
    site([726, 640], 104),
    site([786, 652], 88),
    site([820, 672], 100),
    site([1316, 606], 70),
    site([1400, 640], 84),
  ],
  2441,
);

export const forePines = pines(
  [
    ...stand(points('330,1010 700,1060 1100,1050 1560,1020'), {
      count: 26,
      seed: 2447,
      height: [90, 170],
    }),
    site([470, 1060], 300),
    site([620, 1080], 250),
    site([842, 1070], 210),
    site([1206, 1090], 290),
    site([1266, 1090], 220),
    site([1366, 1070], 250),
  ],
  2459,
);
export const farPines = pines(
  stand(points('380,900 640,930 900,950 1200,940 1500,930'), {
    count: 34,
    seed: 2467,
    height: [60, 120],
  }),
  2473,
);

const TONES = ['gold', 'rust', 'straw'] as const;
export type CrownTone = (typeof TONES)[number];

const scatter = (text: string, sizes: readonly number[]): CrownSite<CrownTone>[] =>
  points(text).map(([x, foot], index) => ({
    x,
    foot,
    size: sizes[index % sizes.length],
    tone: TONES[(index * 2 + (index % 3 === 0 ? 1 : 0)) % 3],
  }));

export const backCrowns = scatter(
  '330,474 372,448 548,424 590,452 608,420 716,470 884,450 924,500 960,552 1180,520 1220,470 1320,470',
  [30, 24, 26, 32, 22],
).map(crown);

export const frontCrowns = scatter(
  '352,566 392,590 470,566 540,584 590,612 622,590 664,600 700,574 726,622 772,590 812,604 556,640 640,652 1336,596 1366,610 1424,600',
  [30, 24, 34, 26, 38, 22],
).map((entry, index) => crown(entry, index + 40));

export const nearPines = pines(
  [
    site([-150, 96], 250),
    site([-40, 190], 330),
    site([62, 250], 280),
    site([150, 420], 190),
    site([226, 580], 170),
    site([300, 760], 180),
    site([-260, 40], 260),
    site([-420, -60], 240),
    site([1690, 500], 230),
    site([1740, 360], 260),
    site([1812, 262], 280),
    site([1900, 170], 260),
    site([2040, 90], 300),
    site([1648, 700], 200),
  ],
  2477,
);
