import { crown, type CrownSite } from '@/lib/scene/foliage/crowns';
import { shrubs } from '@/lib/scene/foliage/shrubs';
import { flecks } from '@/lib/scene/foliage/sward';
import { closed, points, type Point } from '@/lib/scene/sceneGeometry';

export type ShireTone = 'dark' | 'green' | 'olive' | 'blossom';

const grove = (text: string, tones: readonly ShireTone[], sizes: readonly number[]) =>
  points(text).map(([x, foot], index): CrownSite<ShireTone> => ({
    x,
    foot,
    size: sizes[index % sizes.length],
    tone: tones[index % tones.length],
  }));

export const hillTrees = grove(
  `1690,330 1620,344 1500,372 1310,410 1250,430 1180,452 1110,480 1050,500 1460,374 1340,408 1210,452
   1090,494 1750,318 1830,300 1920,290`,
  ['dark', 'dark', 'olive', 'dark'],
  [78, 66, 74, 84, 62],
).map((site, index) => crown(site, index + 100));

export const valleyTrees = grove(
  `-330,600 -210,610 -100,590 20,584 150,580 250,592 360,588 520,580 610,590 760,600 880,584 940,570
   -260,690 -140,720 60,664 30,700 120,790 250,690 540,640 600,660`,
  ['green', 'dark', 'olive', 'green', 'dark'],
  [30, 24, 34, 22, 28],
).map((site, index) => crown(site, index + 140));

export const blossoms = grove('190,800 452,704 -120,806', ['blossom'], [58, 38, 52]).map(
  (site, index) => crown(site, index + 180),
);

export const bed = {
  soil: closed(points('214,824 300,772 520,776 566,800 500,838 330,858 214,824')),
  rows: 'M246 820L330 776M288 834L384 778M336 846L436 780M392 846L486 782M446 842L530 788',
  sprouts: flecks(
    (pick) => {
      const row = Math.floor(pick(0, 5));
      const along = pick(0.05, 0.95);
      return [250 + row * 50 + along * 86, 818 + row * 5 - along * (44 + row * 3)];
    },
    { count: 60, size: [2.4, 4.6], seed: 3301 },
  ),
  poles:
    'M430 806L452 742L470 808M452 742L446 812M486 802L504 742L524 804M504 742L500 808M446 750H510',
};

const around = (text: string, spread: number): Point[] =>
  points(text).flatMap(([x, y]): Point[] => [
    [x, y],
    [x + spread, y + spread * 0.24],
    [x - spread * 0.8, y + spread * 0.3],
  ]);

export const footShrubs = shrubs(around('872,838 826,846 1410,842 566,852 806,852', 18), {
  size: [16, 28],
  seed: 3307,
});
export const footFlowers = flecks(
  (pick) => [pick(0, 1) > 0.4 ? pick(800, 900) : pick(530, 600), pick(822, 862)],
  { count: 60, size: [1.8, 3.4], seed: 3313 },
);

export const pot = {
  tree: crown<ShireTone>({ x: 1030, foot: 830, size: 46, tone: 'olive' }, 200),
  clay: closed(points('1006,822 1054,822 1047,862 1013,862')),
  rim: closed(points('1002,814 1058,814 1056,826 1004,826')),
};
export const jug = {
  body: 'M1330 838C1322 838 1320 860 1326 874H1350C1356 860 1354 838 1346 838L1350 826H1326Z',
  handle: 'M1351 834C1364 834 1364 856 1353 858',
};
export const bench = {
  back: closed(points('742,800 848,806 848,826 742,820')),
  seat: closed(points('732,842 858,848 864,858 726,851')),
  legs: 'M742 818V880M848 822V886M734 850V890M858 856V896',
};

const NEAR_LEFT = `-420,900 -330,880 -240,900 -150,880 -60,910 20,900 90,930 150,960 60,960 -30,960 -130,950
  -240,960 -360,960 200,1000 120,1010 20,1020 -90,1020 -220,1030 -340,1030`;
export const whitethorn = {
  ...shrubs(points(NEAR_LEFT), { size: [62, 92], seed: 3319, dabs: 9 }),
  bloom: flecks(
    (pick) => {
      const x = pick(-460, 230);
      return [x, 858 + Math.max(0, x) * 0.4 + pick(0, 1) ** 1.5 * 170];
    },
    { count: 520, size: [2.4, 7], seed: 3323 },
  ),
};
export const nearHedge = {
  ...shrubs(
    points(
      `1420,1010 1500,980 1590,960 1680,930 1780,900 1890,880 2000,860 2120,850 1480,1040 1600,1030
       1720,1010 1840,980 1960,960 2080,950 2200,900`,
    ),
    { size: [58, 88], seed: 3329, dabs: 9 },
  ),
  bloom: flecks(
    (pick) => {
      const x = pick(1400, 2200);
      return [x, 960 - (x - 1400) * 0.18 + pick(-20, 90)];
    },
    { count: 130, size: [2, 5], seed: 3331 },
  ),
};
