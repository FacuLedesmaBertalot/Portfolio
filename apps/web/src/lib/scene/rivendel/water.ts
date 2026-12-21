import { VALE_VIEW } from '@/lib/scene/rivendel/view';
import { num, roughen, type Point } from '@/lib/scene/sceneGeometry';
import { picker } from '@/lib/scene/stone/carve';

interface FallSite {
  top: readonly [left: number, right: number];
  foot: readonly [left: number, right: number];
  y: readonly [top: number, foot: number];
  seconds: number;
}

export interface Fall {
  key: string;
  box: { left: string; top: string; width: string; height: string };
  clip: string;
  seconds: string;
  delay: string;
}

const percent = (share: number) => `${num(share * 100)}%`;

function fall({ top, foot, y, seconds }: FallSite, index: number): Fall {
  const seed = 2503 + index * 13;
  const pad = 6;
  const left = Math.min(top[0], foot[0]) - pad;
  const right = Math.max(top[1], foot[1]) + pad;
  const [head, base] = y;
  const height = base - head;
  const edge = (from: number, to: number, offset: number) =>
    roughen(
      [
        [from, head],
        [from + (to - from) * 0.3, head + height * 0.34],
        [from + (to - from) * 0.62, head + height * 0.66],
        [to, base],
      ],
      { depth: 2, amplitude: Math.min(14, (top[1] - top[0]) * 0.8), seed: seed + offset },
    );
  const outline = [...edge(top[0], foot[0], 0).reverse(), ...edge(top[1], foot[1], 1)];
  const corner = ([x, py]: Point) =>
    `${percent((x - left) / (right - left))} ${percent((py - head) / height)}`;
  return {
    key: `${String(top[0])}-${String(head)}`,
    box: {
      left: percent(left / VALE_VIEW.width),
      top: percent(head / VALE_VIEW.height),
      width: percent((right - left) / VALE_VIEW.width),
      height: percent(height / VALE_VIEW.height),
    },
    clip: `polygon(${outline.map(corner).join(', ')})`,
    seconds: `${String(seconds)}s`,
    delay: `${num(-seconds * ((index * 0.37) % 1))}s`,
  };
}

const gorgeFalls = [
  { top: [1484, 1546], foot: [1466, 1570], y: [330, 860], seconds: 9 } as const,
].map(fall);

const wallFalls = (
  [
    { top: [498, 512], foot: [490, 528], y: [24, 330], seconds: 8 },
    { top: [566, 573], foot: [560, 580], y: [70, 300], seconds: 8.6 },
    { top: [826, 836], foot: [816, 846], y: [88, 330], seconds: 7.6 },
    { top: [1008, 1020], foot: [1000, 1034], y: [180, 470], seconds: 7 },
    { top: [1160, 1167], foot: [1154, 1176], y: [318, 500], seconds: 6.6 },
    { top: [250, 262], foot: [242, 272], y: [60, 420], seconds: 8.2 },
  ] as const
).map((site, index) => fall(site, index + 10));

export const backFalls = [...gorgeFalls, ...wallFalls];

export const bridgeFalls = (
  [
    { top: [892, 908], foot: [880, 916], y: [574, 900], seconds: 4.6 },
    { top: [934, 970], foot: [926, 976], y: [574, 960], seconds: 4 },
    { top: [1000, 1044], foot: [992, 1056], y: [574, 990], seconds: 3.6 },
    { top: [1072, 1110], foot: [1066, 1122], y: [574, 970], seconds: 4.2 },
    { top: [1142, 1172], foot: [1138, 1186], y: [574, 940], seconds: 4.4 },
    { top: [1212, 1226], foot: [1206, 1232], y: [574, 880], seconds: 5 },
    { top: [1396, 1412], foot: [1388, 1430], y: [668, 900], seconds: 5.2 },
  ] as const
).map((site, index) => fall(site, index + 30));

const TILE = 100;

export function currents(seed: number, count: number): string {
  const pick = picker(seed);
  return Array.from({ length: count }, () => {
    const x = num(pick(2, 98));
    const y = pick(0, TILE);
    const length = pick(6, 30);
    return [-TILE, 0, TILE].map((shift) => `M${x} ${num(y + shift)}v${num(length)}`).join('');
  }).join('');
}

export const deepCurrents = currents(2557, 70);
export const brightCurrents = currents(2579, 60);
