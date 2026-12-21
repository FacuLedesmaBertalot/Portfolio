import {
  arch,
  battlement,
  frontTone,
  isShaded,
  rect,
  sideTone,
  type Box,
  type Face,
} from '@/lib/scene/minasTirith/faces';
import type { Point } from '@/lib/scene/sceneGeometry';

export type Crown = 'battlement' | 'cone' | 'gable';

export interface TowerSite extends Box {
  crown: Crown;
  flare?: number;
}

export interface TowerShape {
  faces: Face[];
  windows: Point[][];
}

const SHADE_SHARE = 0.36;
const PITCH: Record<Exclude<Crown, 'battlement'>, number> = { cone: 1.9, gable: 0.62 };

function roofFaces({ x, width, top, crown }: TowerSite): Face[] {
  if (crown === 'battlement') {
    return [{ tone: frontTone(x), line: battlement({ x, width, top }) }];
  }
  const peak: Point = [x + width / 2, top - width * PITCH[crown]];
  const ridge: Point = [x + width * SHADE_SHARE, top];
  const lit = isShaded(x) ? 'roofShade' : 'roof';
  return [
    { tone: lit, line: [[x - 1.2, top], peak, [x + width + 1.2, top]] },
    { tone: 'roofShade', line: [[x - 1.2, top], peak, ridge] },
  ];
}

function flareFaces({ x, width, top, flare = 0 }: TowerSite): Face[] {
  if (flare === 0) return [];
  const box = { x: x - flare, width: width + flare * 2, top, foot: top + 7 };
  const lip: Point[] = [
    ...rect(box).slice(1),
    [x + width, box.foot + flare * 1.6],
    [x, box.foot + flare * 1.6],
    [box.x, box.foot],
  ];
  return [
    { tone: frontTone(x), line: lip },
    { tone: sideTone(x), line: rect({ ...box, width: box.width * SHADE_SHARE }) },
  ];
}

export function tower(site: TowerSite): TowerShape {
  const { x, width, top, foot, flare = 0 } = site;
  const wide = { ...site, x: x - flare, width: width + flare * 2 };
  const slit = Math.min(2.6, width * 0.2);
  const middle = x + width * 0.62;
  const rows = Math.max(1, Math.floor((foot - top) / 22));
  return {
    faces: [
      { tone: frontTone(x), line: rect(site) },
      { tone: sideTone(x), line: rect({ ...site, width: width * SHADE_SHARE }) },
      ...flareFaces(site),
      ...roofFaces(wide),
    ],
    windows: Array.from({ length: rows }, (_, row) => {
      const start = top + 7 + flare * 2 + row * 20;
      return arch({ x: middle - slit / 2, width: slit, top: start, foot: start + slit * 2.6 });
    }).filter((window) => window[0][1] < foot - 2),
  };
}
