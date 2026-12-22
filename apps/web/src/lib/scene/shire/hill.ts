import { flecks, fringe, sward } from '@/lib/scene/foliage/sward';
import { crossY } from '@/lib/scene/shapes/curves';
import { rolling, smooth } from '@/lib/scene/shapes/rolling';
import { SHIRE_FRAME } from '@/lib/scene/shire/view';
import {
  closed,
  points,
  polyline,
  ridge,
  round,
  washSpan,
  type Point,
} from '@/lib/scene/sceneGeometry';
import { picker } from '@/lib/scene/stone/carve';

const line = rolling(
  `-2400,1010 -900,980 -300,962 40,930 260,890 430,834 570,764 700,684 850,594 1000,508 1150,438
   1300,384 1450,342 1600,308 1800,272 2100,240 2600,222 4000,220`,
  { seed: 3079, amplitude: 4 },
);
export const hillLine = line;

export const hill = {
  body: ridge(line, SHIRE_FRAME),
  edge: polyline(line),
  wash: washSpan(line, 1000),
  crest: sward(line, {
    span: [100, 2400],
    depth: [0, 4],
    count: 230,
    size: [7, 15],
    lean: -0.4,
    seed: 3083,
  }),
  sunlit: sward(line, {
    span: [240, 2100],
    depth: [14, 190],
    count: 420,
    size: [10, 24],
    lean: -0.9,
    seed: 3089,
  }),
  shaded: sward(line, {
    span: [200, 2100],
    depth: [30, 320],
    count: 420,
    size: [9, 20],
    lean: -0.8,
    seed: 3109,
  }),
  daisies: flecks(
    (pick) => {
      const x = pick(300, 2100);
      return [x, crossY(line, x) + pick(8, 36) + pick(0, 1) ** 2 * 210];
    },
    { count: 330, size: [1.2, 3.2], seed: 3119 },
  ),
};

const swell = (span: readonly [number, number], drop: number, thick: number): string => {
  const [from, to] = span;
  const along = Array.from({ length: 13 }, (_, index) => from + ((to - from) * index) / 12);
  const top = along.map((x): Point => [x, crossY(line, x) + drop]);
  const foot = along.map((x, index): Point => [
    x,
    crossY(line, x) + drop + Math.sin((Math.PI * index) / 12) * thick,
  ]);
  return closed(smooth([...top, ...foot.toReversed()]));
};

export const swells = {
  light: [
    swell([520, 1080], 12, 34),
    swell([1180, 1900], 22, 46),
    swell([1420, 2200], 130, 60),
    swell([600, 860], 74, 30),
  ].join(''),
  dark: [swell([420, 900], 58, 40), swell([1240, 1760], 92, 40), swell([1460, 2300], 226, 70)].join(
    '',
  ),
};

export const terrace = closed(
  smooth(
    points(
      `640,836 780,826 900,830 1180,828 1400,834 1420,862 1360,900 1330,960 1350,1060 1300,1300
       420,1300 440,1060 500,960 560,890 600,852 640,836`,
    ),
  ),
);
function paving(seed: number) {
  const pick = picker(seed);
  const light: string[] = [];
  const dark: string[] = [];
  let top = 824;
  while (top < 1120) {
    const tall = 10 + (top - 824) * 0.17;
    for (let x = 380 - pick(0, 60); x < 1430;) {
      const wide = tall * pick(2.2, 4.2);
      const gap = tall * 0.07;
      const nudge = () => pick(-0.09, 0.09) * tall;
      const stone = closed([
        [round(x + gap), round(top + gap + nudge())],
        [round(x + wide - gap + nudge()), round(top + gap + nudge())],
        [round(x + wide - gap + nudge()), round(top + tall - gap + nudge())],
        [round(x + gap + nudge()), round(top + tall - gap)],
      ]);
      (pick(0, 1) > 0.42 ? light : dark).push(stone);
      x += wide;
    }
    top += tall;
  }
  return { light: light.join(''), dark: dark.join('') };
}
export const flags = paving(3121);

const bankLine = rolling(
  `1290,1080 1316,980 1350,900 1400,846 1470,800 1570,742 1700,690 1900,640 2300,600 4000,590`,
  { seed: 3163, amplitude: 5 },
);
export const bank = {
  body: closed([[1290, 2100], ...bankLine, [4000, 2100]]),
  edge: polyline(bankLine),
  fringe: fringe(bankLine, { drop: [6, 16], step: 9, seed: 3167 }),
  sunlit: sward(bankLine, {
    span: [1340, 2100],
    depth: [6, 150],
    count: 190,
    size: [10, 24],
    lean: -0.6,
    seed: 3169,
  }),
  shaded: sward(bankLine, {
    span: [1320, 2100],
    depth: [40, 260],
    count: 160,
    size: [10, 22],
    lean: -0.5,
    seed: 3181,
  }),
  daisies: flecks(
    (pick) => {
      const x = pick(1350, 2100);
      return [x, crossY(bankLine, x) + pick(4, 150)];
    },
    { count: 210, size: [1.6, 4], seed: 3187 },
  ),
};
