import { LAND_FRAME, WASH_FLOOR } from '@/lib/scene/minasTirith/view';
import { mistBanks } from '@/lib/scene/mistBanks';
import type { CloudBank } from '@/lib/scene/sceneAtmosphere';
import { points, ridge, roughen, washSpan } from '@/lib/scene/sceneGeometry';
import { blooms, grass, streaks } from '@/lib/scene/sceneStrokes';
import type { MurkBank } from '@/lib/scene/skyMurk';
import { pile } from '@/lib/scene/stone/blocks';

const land = (text: string, amplitude: number, seed: number) =>
  roughen(points(text), { depth: 4, amplitude, seed });

const fieldLine = land(
  `-2400,636 -1700,618 -1100,640 -640,622 -300,638 -60,616 180,630 420,644 900,642 1180,636
   1360,618 1560,630 1800,608 2300,632 3000,614 4000,630`,
  9,
  1501,
);
export const field = ridge(fieldLine, LAND_FRAME);
const fieldBox = { x: -500, y: 664, width: 2700, height: 190 };
export const fieldBands = blooms(fieldBox, { count: 26, seed: 1511, size: [90, 240] });
export const fieldStreaks = streaks(fieldBox, { count: 150, seed: 1523 });
export const roads =
  'M786 660 C740 690 560 716 330 736 C40 762 -400 780 -900 800 L-900 822 C-380 798 60 778 340 748 C580 724 770 694 802 660 Z' +
  'M96 690 C330 706 560 742 760 800 C960 858 1180 960 1360 1120 L1500 1120 C1280 940 1010 840 812 788 C600 734 350 698 100 684 Z';

const meadowLine = land(
  '-2400,850 -300,846 60,836 380,824 640,800 900,772 1160,752 1400,738 1700,724 4000,690',
  12,
  1531,
);
export const meadow = ridge(meadowLine, LAND_FRAME);
const meadowBox = { x: -500, y: 770, width: 2700, height: 330 };
export const meadowGrass = grass(meadowBox, { count: 2600, seed: 1543 });
export const meadowLight = grass(meadowBox, { count: 1100, seed: 1549 });
export const meadowBands = blooms(meadowBox, { count: 18, seed: 1553, size: [80, 220] });

export const PELENNOR_WASH = {
  field: washSpan(fieldLine, WASH_FLOOR),
  meadow: washSpan(meadowLine, WASH_FLOOR + 80),
} as const;

const slab = {
  rows: 3,
  width: [96, 180],
  height: [44, 74],
  crest: 0.9,
  grow: 0.1,
  tilt: [-0.16, 0.12],
} as const;

export const farSlabs = pile({
  ...slab,
  contour: points('1290,762 1400,716 1520,690 1700,680 1900,700 2300,690'),
  drop: 40,
  step: 96,
  floor: 850,
  seed: 1567,
});

export const nearSlabs = pile({
  ...slab,
  contour: points('-700,900 -200,880 20,886 160,900 270,930 380,985'),
  drop: 52,
  step: 128,
  floor: 1300,
  seed: 1571,
});

export const looseSlabs = pile({
  ...slab,
  rows: 1,
  contour: points('700,960 1010,936 1240,900 1330,884'),
  drop: 30,
  step: 210,
  floor: 1000,
  seed: 1579,
});

export const peakClouds: readonly CloudBank[] = [
  { x: 470, y: 250, scale: 1.15, duration: '120s', reverse: false },
  { x: 700, y: 214, scale: 0.8, duration: '96s', reverse: true },
  { x: 1190, y: 86, scale: 1.1, duration: '110s', reverse: true },
  { x: 1420, y: 128, scale: 1.3, duration: '130s', reverse: false },
  { x: 1780, y: 190, scale: 1.3, duration: '118s', reverse: true },
];
export const slopeWisps: readonly CloudBank[] = [
  { x: 1240, y: 300, scale: 0.7, duration: '92s', reverse: false },
  { x: 380, y: 430, scale: 0.6, duration: '104s', reverse: true },
];
export const footMist = mistBanks({
  span: [-1800, 3400],
  y: [596, 630],
  width: [340, 680],
  height: [70, 130],
  gap: [-60, 160],
  seconds: [84, 124],
  seed: 1583,
});
export const fieldMist = mistBanks({
  span: [-1800, 3400],
  y: [646, 742],
  width: [200, 460],
  height: [38, 84],
  gap: [60, 300],
  seconds: [70, 110],
  seed: 1613,
});

export const citySky: readonly MurkBank[] = [
  { x: 200, y: 40, rx: 900, ry: 130, tone: 'ash', weight: 0.7, duration: '140s', reverse: false },
  { x: 1300, y: 20, rx: 900, ry: 120, tone: 'ash', weight: 0.8, duration: '126s', reverse: true },
  { x: 640, y: 190, rx: 760, ry: 90, tone: 'ember', weight: 0.8, duration: '132s', reverse: true },
  {
    x: -300,
    y: 230,
    rx: 620,
    ry: 80,
    tone: 'ember',
    weight: 0.6,
    duration: '120s',
    reverse: false,
  },
];
