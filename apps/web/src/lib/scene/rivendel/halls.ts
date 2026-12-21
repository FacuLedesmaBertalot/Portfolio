import { crossX, crossY, pointedArc, ring, sweep } from '@/lib/scene/rivendel/curves';
import { face, stroke, type Mark } from '@/lib/scene/rivendel/marks';
import { bargeBoard, finial, roofSlope } from '@/lib/scene/rivendel/roofs';
import { arcade, balcony } from '@/lib/scene/rivendel/stonework';
import type { Point } from '@/lib/scene/sceneGeometry';

export interface HallSite {
  peak: Point;
  left: Point;
  right: Point;
  back: { peak: Point; eave: Point };
  floor: number;
  bays: number;
  sideBays: number;
  gable: 'gallery' | 'tracery';
  balcony?: number;
  seed: number;
}

const BOARD = 5.5;

function frame({ peak, left, right }: HallSite) {
  const inset = (right[0] - left[0]) * 0.1;
  return {
    west: sweep(peak, left),
    east: sweep(peak, right),
    from: left[0] + inset,
    to: right[0] - inset,
    eave: Math.max(left[1], right[1]),
  };
}

function sideWall(site: HallSite): Mark[] {
  const { from } = frame(site);
  const start = site.back.eave[0] + 9;
  return arcade(
    {
      x: start,
      width: from - start + 3,
      top: site.back.eave[1] - 4,
      foot: site.floor,
      bays: site.sideBays,
      column: 3,
      band: 8,
    },
    'wallShade',
  );
}

function traceryGable(site: HallSite): Mark[] {
  const { west, east, eave } = frame(site);
  const [axis, top] = site.peak;
  const height = eave - top;
  const base = eave - 4;
  const bows = [0.78, 0.54, 0.3].map((share) => {
    const left = crossX(west, base - height * 0.1);
    const half = (axis - left) * share * 0.84;
    return pointedArc({
      x: axis - half,
      width: half * 2,
      spring: base,
      rise: height * share * 0.86,
    });
  });
  const branches = [-0.66, -0.44, -0.22, 0, 0.22, 0.44, 0.66].map((across): Point[] => {
    const line = across < 0 ? west : east;
    const x = axis + across * (across < 0 ? axis - west[10][0] : east[10][0] - axis);
    return [
      [axis + (x - axis) * 0.42, base],
      [x, crossY(line, x) + 10],
    ];
  });
  return [
    stroke('fine', ...branches, ring([axis, top + height * 0.36], height * 0.075)),
    stroke('rib', ...bows.slice(0, 2)),
    stroke('fine', bows[2]),
  ];
}

function galleryGable(site: HallSite): Mark[] {
  const { west, east, eave } = frame(site);
  const [axis, top] = site.peak;
  const level = top + (eave - top) * 0.72;
  const left = crossX(west, level) + 7;
  const right = crossX(east, level) - 7;
  const columns = [-0.72, -0.4, 0.4, 0.72].map((across): Point[] => {
    const x = axis + across * (across < 0 ? axis - left : right - axis);
    return [
      [x, level],
      [x, crossY(across < 0 ? west : east, x) + 7],
    ];
  });
  const half = (right - left) * 0.17;
  const head = pointedArc({
    x: axis - half,
    width: half * 2,
    spring: top + (level - top) * 0.62,
    rise: (level - top) * 0.36,
  });
  return [
    face('glow', [[axis - half, level], ...head, [axis + half, level]]),
    stroke('rib', [[axis - half, level], ...head, [axis + half, level]]),
    stroke('fine', ...columns),
    ...balcony({ x: left, width: right - left, top: level - 9, foot: level }),
  ];
}

function facade(site: HallSite): Mark[] {
  const { west, east, from, to, eave } = frame(site);
  const { floor, bays } = site;
  const inside: Point[] = [
    [from, floor],
    ...west.toReversed().map(([x, y]): Point => [Math.max(x, from), y + 4]),
    ...east.map(([x, y]): Point => [Math.min(x, to), y + 4]),
    [to, floor],
  ];
  const wall = {
    x: from,
    width: to - from,
    top: eave - 9,
    foot: floor,
    bays,
    column: 3.6,
    band: 9,
    round: site.gable === 'gallery',
  };
  return [
    face('hollow', inside),
    ...(site.gable === 'gallery' ? galleryGable(site) : traceryGable(site)),
    ...arcade(wall),
  ];
}

export function hall(site: HallSite): Mark[] {
  const { peak, back, balcony: reach = 0, floor } = site;
  const { west, east, from, to } = frame(site);
  const deck = { x: from - reach, width: to - from + reach * 2, top: floor - 11, foot: floor };
  return [
    ...sideWall(site),
    ...roofSlope({
      front: west,
      back: sweep(back.peak, back.eave),
      columns: Math.max(8, 2 * Math.round((peak[0] - back.peak[0]) / 17)),
      rows: 6,
      seed: site.seed,
    }),
    ...facade(site),
    ...(reach > 0 ? balcony(deck) : []),
    ...bargeBoard(east, 1, BOARD),
    ...bargeBoard(west, -1, BOARD),
    finial(peak, 1),
    finial(back.peak, -1, 10),
  ];
}
