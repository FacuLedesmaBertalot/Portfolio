import { closed, polyline, roughen, type Point } from '@/lib/scene/sceneGeometry';
import { picker, type Pick } from '@/lib/scene/stone/carve';

type Range = readonly [min: number, max: number];

export interface RockPile {
  contour: readonly Point[];
  rows: number;
  drop: number;
  step: number;
  width: Range;
  height: Range;
  floor: number;
  crest: number;
  grow: number;
  tilt: Range;
  seed: number;
}

export interface RockBlock {
  key: string;
  warm: boolean;
  top: string;
  front: string;
  side: string;
  strata: string;
  edges: string;
}

interface BlockSite {
  x: number;
  y: number;
  width: number;
  height: number;
  crest: number;
  tilt: number;
}

type Corner = 'left' | 'peak' | 'right' | 'inner' | 'foot' | 'baseLeft' | 'baseRight';

const CORNERS: Record<Corner, readonly [across: Range, down: Range]> = {
  left: [
    [-0.58, -0.46],
    [0.2, 0.42],
  ],
  peak: [
    [-0.12, 0.26],
    [-0.04, 0.04],
  ],
  right: [
    [0.46, 0.6],
    [0.14, 0.36],
  ],
  inner: [
    [-0.02, 0.24],
    [0.34, 0.54],
  ],
  foot: [
    [-0.06, 0.2],
    [1.02, 1.1],
  ],
  baseLeft: [
    [-0.66, -0.52],
    [0.96, 1.06],
  ],
  baseRight: [
    [0.54, 0.7],
    [0.94, 1.06],
  ],
};

function corners({ x, y, width, height, crest, tilt }: BlockSite, pick: Pick) {
  const cos = Math.cos(tilt);
  const sin = Math.sin(tilt);
  const place = (corner: Corner): Point => {
    const [across, down] = CORNERS[corner];
    const share = pick(...down);
    const dx = pick(...across) * width;
    const dy = (share * (share < 0.6 ? crest : 1) - 0.5) * height;
    return [x + dx * cos - dy * sin, y + height / 2 + dx * sin + dy * cos];
  };
  return {
    left: place('left'),
    peak: place('peak'),
    right: place('right'),
    inner: place('inner'),
    foot: place('foot'),
    baseLeft: place('baseLeft'),
    baseRight: place('baseRight'),
  };
}

const mix = ([ax, ay]: Point, [bx, by]: Point, t: number): Point => [
  ax + (bx - ax) * t,
  ay + (by - ay) * t,
];

function strata(near: readonly [Point, Point], far: readonly [Point, Point], pick: Pick): string {
  return Array.from({ length: 8 }, (_, index) => {
    const down = (index + pick(0.3, 0.9)) / 8.4;
    const from = mix(near[0], near[1], down);
    const to = mix(far[0], far[1], down + pick(-0.05, 0.05));
    const start = pick(0, 0.55);
    const line = [mix(from, to, start), mix(from, to, start + pick(0.18, 0.42))];
    return polyline(roughen(line, { depth: 2, amplitude: 5, seed: Math.floor(pick(1, 9999)) }));
  }).join('');
}

function block(site: BlockSite, seed: number): RockBlock {
  const pick = picker(seed);
  const at = corners(site, pick);
  const amplitude = Math.min(site.width, site.height) * 0.13;
  const edge = (from: Point, to: Point, index: number) =>
    roughen([from, to], { depth: 3, amplitude, seed: seed * 7 + index });
  const back = [...edge(at.left, at.peak, 1), ...edge(at.peak, at.right, 2)];
  const lipLeft = edge(at.left, at.inner, 3);
  const lipRight = edge(at.inner, at.right, 4);
  const corner = edge(at.inner, at.foot, 5);
  const outerLeft = edge(at.left, at.baseLeft, 6);
  const outerRight = edge(at.right, at.baseRight, 7);
  const lip = [...lipLeft, ...lipRight];
  return {
    key: String(seed),
    warm: pick(0, 1) < 0.5,
    top: closed([...back, ...[...lip].reverse()]),
    front: closed([...lipLeft, ...corner, ...[...outerLeft].reverse()]),
    side: closed([...lipRight, ...outerRight, ...[...corner].reverse()]),
    strata:
      strata([at.left, at.baseLeft], [at.inner, at.foot], pick) +
      strata([at.inner, at.foot], [at.right, at.baseRight], pick),
    edges: [back, lip, corner, outerLeft, outerRight].map(polyline).join(''),
  };
}

function heightAt(contour: readonly Point[], x: number): number {
  const next = contour.findIndex(([at]) => at >= x);
  if (next <= 0) return contour.at(next)?.[1] ?? 0;
  const [from, to] = [contour[next - 1], contour[next]];
  return mix(from, to, (x - from[0]) / (to[0] - from[0]))[1];
}

export function pile(rocks: RockPile): RockBlock[] {
  const { contour, rows, drop, step, floor, crest, seed } = rocks;
  const pick = picker(seed);
  const start = contour[0][0];
  const end = contour[contour.length - 1][0];
  const columns = Math.ceil((end - start) / step);
  const sites = Array.from({ length: rows * columns }, (_, index): BlockSite => {
    const row = Math.floor(index / columns);
    const x = start + ((index % columns) + (row % 2) * 0.5 + pick(-0.28, 0.28)) * step;
    const y = heightAt(contour, Math.min(Math.max(x, start), end)) + (row + pick(-0.3, 0.3)) * drop;
    const grow = 1 + row * rocks.grow;
    return {
      x,
      y,
      width: pick(...rocks.width) * grow,
      height: pick(...rocks.height) * grow,
      crest,
      tilt: pick(...rocks.tilt),
    };
  });
  return sites
    .filter(({ y }) => y < floor)
    .sort((a, b) => a.y + a.height - b.y - b.height)
    .map((site, index) => block(site, seed * 100 + index * 13));
}
