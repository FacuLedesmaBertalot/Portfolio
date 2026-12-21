import { closed, num, type Point } from '@/lib/scene/sceneGeometry';
import { picker } from '@/lib/scene/stone/carve';

export interface PineSite {
  x: number;
  foot: number;
  height: number;
}

export interface Pines {
  body: string;
  shade: string;
}

function pine({ x, foot, height }: PineSite, seed: number) {
  const pick = picker(seed);
  const tiers = Math.max(6, Math.round(height / 13));
  const reach = height * pick(0.17, 0.22);
  const bough = (index: number, side: 1 | -1): Point[] => {
    const share = (index + 1) / tiers;
    const y = foot - height * (1 - share) - height * 0.06;
    const out = reach * share ** 0.85 * pick(0.78, 1.14);
    return [
      [x + side * out, y + height * 0.012],
      [x + side * out * 0.42, y - height * 0.012],
    ];
  };
  const down = Array.from({ length: tiers }, (_, index) => bough(index, 1)).flat();
  const up = Array.from({ length: tiers }, (_, index) => bough(index, -1)).flat();
  const top: Point = [x, foot - height];
  const trunk = height * 0.016 + 0.6;
  const base: Point[] = [
    [x + trunk, foot - height * 0.07],
    [x + trunk, foot],
    [x - trunk, foot],
    [x - trunk, foot - height * 0.07],
  ];
  const core = down.map(([px, py], index): Point => [
    x + (px - x) * (index % 2 === 0 ? 0.24 : 0.02),
    py,
  ]);
  const tidy = (line: readonly Point[]) =>
    closed(line.map(([px, py]): Point => [Number(num(px)), Number(num(py))]));
  return {
    body: tidy([top, ...down, ...base, ...up.toReversed()]),
    shade: tidy([top, ...down, ...core.toReversed()]),
  };
}

export function pines(sites: readonly PineSite[], seed: number): Pines {
  const trees = sites.map((site, index) => pine(site, seed + index * 3));
  return {
    body: trees.map(({ body }) => body).join(''),
    shade: trees.map(({ shade }) => shade).join(''),
  };
}

interface StandOptions {
  count: number;
  seed: number;
  height: readonly [number, number];
}

export function stand(line: readonly Point[], { count, seed, height }: StandOptions): PineSite[] {
  const pick = picker(seed);
  return Array.from({ length: count }, () => {
    const along = pick(0, line.length - 1.001);
    const [x1, y1] = line[Math.floor(along)];
    const [x2, y2] = line[Math.floor(along) + 1];
    const share = along % 1;
    return {
      x: x1 + (x2 - x1) * share,
      foot: y1 + (y2 - y1) * share + 7,
      height: pick(...height),
    };
  }).sort((a, b) => a.foot - b.foot);
}
