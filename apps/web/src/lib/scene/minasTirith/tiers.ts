import type { Point } from '@/lib/scene/sceneGeometry';

export interface TierSite {
  x: number;
  half: number;
  top: number;
  foot: number;
  bow: number;
  turrets: number;
  seed: number;
}

export interface Tier {
  site: TierSite;
  at: (turn: number, down?: number) => Point;
}

export const PIER_X = 862;

const SITES: readonly TierSite[] = [
  { x: 912, half: 72, top: 292, foot: 352, bow: 5, turrets: 5, seed: 1201 },
  { x: 900, half: 128, top: 340, foot: 404, bow: 8, turrets: 6, seed: 1213 },
  { x: 902, half: 178, top: 392, foot: 460, bow: 9, turrets: 7, seed: 1217 },
  { x: 902, half: 222, top: 447, foot: 518, bow: 9, turrets: 8, seed: 1223 },
  { x: 900, half: 268, top: 505, foot: 574, bow: 8, turrets: 9, seed: 1229 },
  { x: 892, half: 312, top: 562, foot: 632, bow: 6, turrets: 10, seed: 1231 },
  { x: 886, half: 362, top: 622, foot: 664, bow: 3, turrets: 13, seed: 1237 },
];

export const QUARTER = Math.PI / 2;

function tier(site: TierSite): Tier {
  return {
    site,
    at: (turn, down = 0) => [
      site.x + site.half * Math.sin(turn * QUARTER),
      site.top + site.bow * (1 - Math.cos(turn * QUARTER)) + down * (site.foot - site.top),
    ],
  };
}

export const tiers = SITES.map(tier);
