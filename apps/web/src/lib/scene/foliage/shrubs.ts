import { flecks } from '@/lib/scene/foliage/sward';
import { blob, type Point } from '@/lib/scene/sceneGeometry';
import { picker } from '@/lib/scene/stone/carve';

export interface Shrub {
  body: string;
  shade: string;
  light: string;
}

type Range = readonly [min: number, max: number];

interface ShrubOptions {
  size: Range;
  seed: number;
  dabs?: number;
}

export function shrubs(sites: readonly Point[], { size, seed, dabs = 7 }: ShrubOptions): Shrub {
  const pick = picker(seed);
  const mounds = sites.map(([x, y]) => ({ x, y, r: pick(...size) }));
  const scatter = (side: 1 | -1, offset: number) =>
    mounds
      .map(({ x, y, r }, index) =>
        flecks(
          (choose) => [
            x + side * r * choose(-0.35, 0.75),
            y + side * r * choose(-0.2, 0.6) - (side < 0 ? r * 0.12 : 0),
          ],
          { count: dabs, size: [r * 0.07, r * 0.2], seed: seed + offset + index },
        ),
      )
      .join('');
  return {
    body: mounds
      .map(({ x, y, r }, index) => blob([x, y], [r, r * 0.78], { seed: seed + index, wobble: 0.4 }))
      .join(''),
    shade: scatter(1, 101),
    light: scatter(-1, 211),
  };
}
