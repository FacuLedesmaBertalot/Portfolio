import { paths, picker, shape, toneOf, type Pick, type Tone } from '@/lib/scene/baradDur/model';
import { polyline, type Point } from '@/lib/scene/sceneGeometry';

export interface Mass {
  outline: readonly Point[];
  size: readonly [min: number, max: number];
  seed: number;
}

export interface Rubble {
  body: string;
  lit: string;
  mid: string;
  dark: string;
  seams: string;
  lights: string;
}

function inside([x, y]: Point, polygon: readonly Point[]): boolean {
  return polygon.reduce((hit, [x1, y1], index) => {
    const [x2, y2] = polygon[(index + 1) % polygon.length];
    const crosses = y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1;
    return crosses ? !hit : hit;
  }, false);
}

function block([cx, cy]: Point, radius: number, pick: Pick): Point[] {
  const tilt = pick(-0.7, 0.3);
  return Array.from({ length: 6 }, (_, index): Point => {
    const angle = (index / 6) * Math.PI * 2 + pick(-0.3, 0.3);
    const reach = radius * pick(0.65, 1.1);
    const x = Math.cos(angle) * reach * 1.35;
    const y = Math.sin(angle) * reach * 0.8;
    return [
      cx + x * Math.cos(tilt) - y * Math.sin(tilt),
      cy + x * Math.sin(tilt) + y * Math.cos(tilt),
    ];
  });
}

function blocks({
  outline,
  size,
  seed,
}: Mass): { shard: Point[]; center: Point; radius: number }[] {
  const pick = picker(seed);
  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  const [left, right, top, bottom] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  const average = (size[0] + size[1]) / 2;
  const count = Math.round((((right - left) * (bottom - top)) / (average * average)) * 1.3);
  return Array.from({ length: count }, () => {
    const center: Point = [pick(left, right), pick(top, bottom)];
    const radius = pick(size[0], size[1]);
    return { shard: block(center, radius, pick), center, radius };
  })
    .filter(({ center }) => inside(center, outline))
    .sort((a, b) => a.center[1] - b.center[1]);
}

export function rubble(masses: readonly Mass[]): Rubble {
  const faces: Record<Tone, Point[][]> = { lit: [], mid: [], dark: [] };
  const lights: Point[][] = [];
  const shards: Point[][] = [];
  for (const mass of masses) {
    for (const { shard, center, radius } of blocks(mass)) {
      const peak: Point = [center[0] - radius * 0.12, center[1] - radius * 0.18];
      shards.push(shard);
      shard.forEach((point, index) => {
        const next = shard[(index + 1) % shard.length];
        const tone = toneOf(peak, [(point[0] + next[0]) / 2, (point[1] + next[1]) / 2]);
        faces[tone].push([peak, point, next]);
        if (tone === 'lit') lights.push([point, next]);
      });
    }
  }
  return {
    body: paths(masses.map(({ outline, seed }) => shape(outline, seed, 6))),
    lit: paths(faces.lit),
    mid: paths(faces.mid),
    dark: paths(faces.dark),
    seams: paths(shards),
    lights: lights.map(polyline).join(''),
  };
}
