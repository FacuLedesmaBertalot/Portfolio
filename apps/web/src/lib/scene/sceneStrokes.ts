import { blob, num, seeded, type Point } from '@/lib/scene/sceneGeometry';

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

type Random = () => number;

function between(random: Random, [min, max]: readonly [min: number, max: number]): number {
  return min + random() * (max - min);
}

function range(count: number): number[] {
  return Array.from({ length: count }, (_, index) => index);
}

function drawEach<T>(
  seed: number,
  items: readonly T[],
  draw: (item: T, random: Random) => string,
): string {
  const random = seeded(seed);
  return items.map((item) => draw(item, random)).join('');
}

interface HatchOptions {
  count: number;
  seed: number;
  lean: number;
  length?: readonly [min: number, max: number];
}

export function hatch(box: Box, { count, seed, lean, length = [10, 34] }: HatchOptions): string {
  return drawEach(seed, range(count), (_, random) => {
    const x = box.x + random() * box.width;
    const y = box.y + random() * box.height;
    const size = between(random, length);
    const dx = num(size * (lean + (random() - 0.5) * 0.2));
    const lines = 3 + Math.floor(random() * 3);
    return range(lines)
      .map((line) => {
        const shorter = size * (0.75 + random() * 0.25);
        return `M${num(x + line * 2.6)} ${num(y + line * 0.8)}l${dx} ${num(shorter)}`;
      })
      .join('');
  });
}

interface GullyOptions {
  seed: number;
  every: number;
  length: readonly [min: number, max: number];
  lean: number;
}

export function gullies(line: readonly Point[], { seed, every, length, lean }: GullyOptions) {
  const starts = line.filter((_, index) => index % every === 0);
  return drawEach(seed, starts, ([x, y], random) => {
    const total = between(random, length);
    const step = (share: number) => {
      const dy = total * share;
      return `${num(dy * (lean + (random() - 0.5) * 0.7))} ${num(dy)}`;
    };
    const top = `M${num(x)} ${num(y + 2 + random() * 5)}l${step(0.35)}l${step(0.2)}`;
    return `${top}m${step(0.12)}l${step(0.33)}`;
  });
}

export function grass(box: Box, { count, seed }: { count: number; seed: number }): string {
  return drawEach(seed, range(count), (_, random) => {
    const depth = Math.sqrt(random());
    const size = 2 + depth * depth * 16 * (0.5 + random() * 0.7);
    const start = `M${num(box.x + random() * box.width)} ${num(box.y + depth * box.height)}`;
    return `${start}l${num((random() - 0.35) * size * 0.35)} ${num(-size)}`;
  });
}

export function streaks(box: Box, { count, seed }: { count: number; seed: number }): string {
  return drawEach(seed, range(count), (_, random) => {
    const depth = random();
    const length = 20 + depth * 90 * (0.5 + random());
    const start = `M${num(box.x + random() * box.width)} ${num(box.y + depth * box.height)}`;
    return `${start}l${num(length)} ${num((random() - 0.5) * 3)}`;
  });
}

interface ScatterOptions {
  count: number;
  seed: number;
  size: readonly [min: number, max: number];
}

export function shards(box: Box, { count, seed, size }: ScatterOptions): string {
  return drawEach(seed, range(count), (_, random) => {
    const width = between(random, size);
    const drop = width * (0.06 + random() * 0.1);
    const tilt = (random() - 0.5) * 0.4;
    const start = `M${num(box.x + random() * box.width)} ${num(box.y + random() * box.height)}`;
    const back = `l${num(-width * (0.55 + random() * 0.3))} ${num(drop)}`;
    return `${start}l${num(width)} ${num(width * tilt)}${back}z`;
  });
}

export function blooms(box: Box, { count, seed, size }: ScatterOptions): string {
  return drawEach(seed, range(count), (index, random) => {
    const width = between(random, size);
    const center: Point = [box.x + random() * box.width, box.y + random() * box.height];
    return blob(center, [width, width * (0.35 + random() * 0.3)], {
      seed: seed + index,
      wobble: 0.5,
    });
  });
}
