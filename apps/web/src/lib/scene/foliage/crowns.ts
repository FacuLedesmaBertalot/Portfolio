import { bezier } from '@/lib/scene/shapes/curves';
import { blob, closed, num, polyline, round, type Point } from '@/lib/scene/sceneGeometry';
import { picker, type Pick } from '@/lib/scene/stone/carve';

export interface CrownSite<Tone extends string> {
  x: number;
  foot: number;
  size: number;
  tone: Tone;
}

export interface Crown<Tone extends string> {
  key: string;
  tone: Tone;
  size: number;
  body: string;
  shade: string;
  light: string;
  trunk: string;
}

interface Clump {
  center: Point;
  radius: number;
}

const CLUMPS: readonly (readonly [across: number, up: number, radius: number])[] = [
  [0, 1.86, 0.34],
  [-0.34, 1.62, 0.36],
  [0.36, 1.56, 0.37],
  [0.02, 1.38, 0.44],
  [-0.62, 1.22, 0.35],
  [0.64, 1.16, 0.35],
  [-0.3, 1, 0.38],
  [0.32, 0.92, 0.37],
  [-0.72, 0.86, 0.25],
  [0.76, 0.78, 0.24],
];

function limb(from: Point, to: Point): string {
  const middle = (from[1] + to[1]) / 2;
  const line = bezier([from, [from[0], middle], [to[0], middle], to], 4);
  return polyline(line.map(([x, y]): Point => [round(x), round(y)]));
}

function dabs({ center: [x, y], radius }: Clump, pick: Pick, side: 1 | -1): string {
  return Array.from({ length: 5 }, () => {
    const angle = pick(0.15, 1.45) + (side < 0 ? Math.PI : 0);
    const reach = radius * pick(0.35, 0.82);
    const wide = radius * pick(0.16, 0.36);
    const high = radius * pick(0.09, 0.19);
    const at = (across: number, down: number): Point => [
      round(x + Math.cos(angle) * reach + wide * across),
      round(y + Math.sin(angle) * reach + high * down),
    ];
    return closed([
      at(-1, 0.2),
      at(-0.5, -0.8),
      at(0.4, -1),
      at(1, -0.1),
      at(0.5, 0.9),
      at(-0.4, 1),
    ]);
  }).join('');
}

export function crown<Tone extends string>(
  { x, foot, size, tone }: CrownSite<Tone>,
  index: number,
): Crown<Tone> {
  const seed = 2300 + index * 11;
  const pick = picker(seed);
  const lean = pick(-0.12, 0.12);
  const clumps = CLUMPS.map(([across, up, radius]): Clump => ({
    center: [
      x + (across * pick(0.86, 1.12) + lean * up) * size,
      foot - (up + pick(-0.06, 0.06)) * size,
    ],
    radius: radius * size * pick(0.9, 1.12),
  }));
  const fork: Point = [x + lean * size * 0.4, foot - size * 0.46];
  const limbs = [4, 5, 3].map((clump) => limb(fork, clumps[clump].center));
  return {
    key: `${num(x)}-${num(foot)}`,
    tone,
    size,
    body: clumps
      .map(({ center, radius }, at) =>
        blob(center, [radius, radius * 0.86], { seed: seed + at, wobble: 0.42 }),
      )
      .join(''),
    shade: clumps.map((clump) => dabs(clump, pick, 1)).join(''),
    light: clumps.map((clump) => dabs(clump, pick, -1)).join(''),
    trunk: `${limb([x, foot + 1], fork)}${limbs.join('')}`,
  };
}
