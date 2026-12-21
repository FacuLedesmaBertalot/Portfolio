import type { Point } from '@/lib/scene/sceneGeometry';

export interface Box {
  x: number;
  width: number;
  top: number;
  foot: number;
}

export type Side = 1 | -1;

const range = (count: number) => Array.from({ length: count + 1 }, (_, index) => index / count);

export const mix = ([ax, ay]: Point, [bx, by]: Point, t: number): Point => [
  ax + (bx - ax) * t,
  ay + (by - ay) * t,
];

export const rect = ({ x, width, top, foot }: Box): Point[] => [
  [x, foot],
  [x, top],
  [x + width, top],
  [x + width, foot],
];

export function bezier([a, b, c, d]: readonly [Point, Point, Point, Point], steps = 10): Point[] {
  return range(steps).map((t) => {
    const s = 1 - t;
    const weigh = (axis: 0 | 1) =>
      s ** 3 * a[axis] + 3 * s * s * t * b[axis] + 3 * s * t * t * c[axis] + t ** 3 * d[axis];
    return [weigh(0), weigh(1)];
  });
}

export function sweep(peak: Point, eave: Point): Point[] {
  const dx = eave[0] - peak[0];
  const dy = eave[1] - peak[1];
  return bezier([
    peak,
    [peak[0] + dx * 0.3, peak[1] + dy * 0.44],
    [peak[0] + dx * 0.62, peak[1] + dy * 0.95],
    eave,
  ]);
}

export interface Arc {
  x: number;
  width: number;
  spring: number;
  rise: number;
}

export function pointedArc({ x, width, spring, rise }: Arc): Point[] {
  const half = width / 2;
  const left = bezier(
    [
      [x, spring],
      [x, spring - rise * 0.52],
      [x + half * 0.62, spring - rise * 0.78],
      [x + half, spring - rise],
    ],
    6,
  );
  const right = left.slice(0, -1).map(([px, py]): Point => [x * 2 + width - px, py]);
  return [...left, ...right.toReversed()];
}

export function roundArc({ x, width, spring, rise }: Arc): Point[] {
  return range(10).map((t) => [
    x + (width / 2) * (1 - Math.cos(Math.PI * t)),
    spring - rise * Math.sin(Math.PI * t),
  ]);
}

export function lancet({ x, width, top, foot }: Box): Point[] {
  const rise = Math.min(width * 1.15, (foot - top) * 0.62);
  return [[x, foot], ...pointedArc({ x, width, spring: top + rise, rise }), [x + width, foot]];
}

export function crossX(line: readonly Point[], y: number): number {
  const index = line.findIndex(([, py], at) => at > 0 && py >= y);
  if (index < 1) return line[line.length - 1][0];
  const [x1, y1] = line[index - 1];
  const [x2, y2] = line[index];
  return x1 + ((x2 - x1) * (y - y1)) / (y2 - y1 || 1);
}

export function crossY(line: readonly Point[], x: number): number {
  const index = line.findIndex(([px], at) => at > 0 && (px - x) * (line[at - 1][0] - x) <= 0);
  if (index < 1) return line[line.length - 1][1];
  const [x1, y1] = line[index - 1];
  const [x2, y2] = line[index];
  return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1 || 1);
}

export function leafTip([x, y]: Point, side: Side, size: number): Point[] {
  const at = (across: number, up: number): Point => [x + side * size * across, y - size * up];
  return [
    at(-0.5, -0.1),
    at(0.5, 0.05),
    at(1, 0.4),
    at(1.5, 1),
    at(0.86, 0.72),
    at(0.3, 0.44),
    at(-0.5, 0.3),
  ];
}

export function swanNeck([x, y]: Point, side: Side, size: number): Point[] {
  return [
    ...bezier(
      [
        [x, y + 2],
        [x - side * size * 0.3, y - size * 0.6],
        [x + side * size * 0.06, y - size * 1.25],
        [x + side * size * 0.44, y - size],
      ],
      6,
    ),
    [x + side * size * 0.52, y - size * 0.72],
    [x + side * size * 0.3, y - size * 0.66],
  ];
}

export function beads(from: Point, to: Point, size: number): Point[] {
  const count = Math.max(4, Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / size));
  const crown = Array.from({ length: count }, (_, index) => {
    const start = mix(from, to, index / count);
    const end = mix(from, to, (index + 1) / count);
    const rise = (share: number, up: number): Point => {
      const [x, y] = mix(start, end, share);
      return [x, y - size * up];
    };
    return [rise(0.02, 0.2), rise(0.22, 0.8), rise(0.5, 1), rise(0.78, 0.8), rise(0.98, 0.2)];
  }).flat();
  return [[from[0], from[1] + 1.4], ...crown, [to[0], to[1] + 1.4]];
}

export function scallops(
  from: number,
  to: number,
  { y, size }: { y: number; size: number },
): Point[] {
  const count = Math.max(2, Math.round((to - from) / size));
  const step = (to - from) / count;
  const drops = Array.from({ length: count }, (_, index): Point[] => {
    const x = from + step * index;
    return [
      [x, y + 1],
      [x + step * 0.22, y + size * 0.5],
      [x + step * 0.5, y + size * 0.72],
      [x + step * 0.78, y + size * 0.5],
    ];
  }).flat();
  return [[from, y - 1], ...drops, [to, y + 1], [to, y - 1]];
}

export const ring = ([x, y]: Point, radius: number): Point[] =>
  range(10).map((t) => [
    x + Math.cos(t * Math.PI * 2) * radius,
    y + Math.sin(t * Math.PI * 2) * radius,
  ]);
