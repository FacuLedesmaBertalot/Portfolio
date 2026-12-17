export const SCENE = { width: 1440, height: 480, bleed: 80 } as const;

export type Point = readonly [x: number, y: number];

export function points(text: string): Point[] {
  return text
    .trim()
    .split(/\s+/)
    .map((pair) => {
      const [x, y] = pair.split(',').map(Number);
      return [x, y];
    });
}

export function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

export const round = (value: number) => Math.round(value * 10) / 10;

export const num = (value: number) => String(round(value));

interface RoughenOptions {
  depth: number;
  amplitude: number;
  seed: number;
}

export function roughen(line: readonly Point[], { depth, amplitude, seed }: RoughenOptions) {
  const random = seeded(seed);
  let current = [...line];
  let spread = amplitude;
  for (let level = 0; level < depth; level += 1) {
    const next: Point[] = [];
    for (let index = 0; index < current.length - 1; index += 1) {
      const [x1, y1] = current[index];
      const [x2, y2] = current[index + 1];
      next.push(
        [x1, y1],
        [
          (x1 + x2) / 2 + (random() - 0.5) * spread * 0.5,
          (y1 + y2) / 2 + (random() - 0.5) * spread,
        ],
      );
    }
    const end = current.at(-1);
    if (end) next.push(end);
    current = next;
    spread /= 2;
  }
  return current.map<Point>(([x, y]) => [round(x), round(y)]);
}

function toPath(line: readonly Point[]): string {
  return line.map(([x, y]) => `${String(x)} ${String(y)}`).join(' L');
}

export function polyline(line: readonly Point[]): string {
  return `M${toPath(line)}`;
}

export function closed(line: readonly Point[]): string {
  return `M${toPath(line)} Z`;
}

export interface RidgeFrame {
  floor: number;
  left: number;
  right: number;
  taper?: number;
}

const LANDSCAPE_FRAME: RidgeFrame = {
  floor: SCENE.height + SCENE.bleed,
  left: -SCENE.bleed,
  right: SCENE.width + SCENE.bleed,
};

export function mirrored(line: readonly Point[], copies: number): Point[] {
  const first = line.at(0);
  const last = line.at(-1);
  if (!first || !last) return [];
  const width = last[0] - first[0];
  const tiles = Array.from({ length: copies * 2 + 1 }, (_, index) => {
    const shift = (index - copies) * width;
    if ((index - copies) % 2 === 0) return line.map(([x, y]): Point => [x + shift, y]);
    return line.map(([x, y]): Point => [first[0] + last[0] + shift - x, y]).reverse();
  });
  return tiles.flat();
}

export function washSpan(line: readonly Point[], floor: number): readonly [number, number] {
  return [Math.min(...line.map(([, y]) => y)), floor];
}

export function ridge(line: readonly Point[], frame: RidgeFrame = LANDSCAPE_FRAME): string {
  const first = line.at(0);
  const last = line.at(-1);
  if (!first || !last) return '';
  const { floor, left, right, taper } = frame;
  if (taper === undefined) {
    return closed([[left, floor], [left, first[1]], ...line, [right, last[1]], [right, floor]]);
  }
  return closed([
    [left, floor],
    [first[0] - taper, first[1]],
    ...line,
    [last[0] + taper, last[1]],
    [right, floor],
  ]);
}

interface BlobOptions {
  seed: number;
  flat?: number;
  wobble?: number;
}

export function blob(center: Point, radius: Point, { seed, flat = 0, wobble = 0.24 }: BlobOptions) {
  const random = seeded(seed);
  const [cx, cy] = center;
  const [rx, ry] = radius;
  const steps = 13;
  const outline = Array.from({ length: steps }, (_, index): Point => {
    const angle = (index / steps) * Math.PI * 2;
    const jitter = 1 - wobble / 2 + random() * wobble;
    const sin = Math.sin(angle);
    const squash = sin > 0 ? 1 - flat * sin : 1;
    return [cx + Math.cos(angle) * rx * jitter, cy + sin * ry * jitter * squash];
  });
  const mid = (a: Point, b: Point) => `${num((a[0] + b[0]) / 2)} ${num((a[1] + b[1]) / 2)}`;
  const curves = outline.map((point, index) => {
    const next = outline[(index + 1) % steps];
    return `Q${num(point[0])} ${num(point[1])} ${mid(point, next)}`;
  });
  return `M${mid(outline[steps - 1], outline[0])}${curves.join('')}Z`;
}
