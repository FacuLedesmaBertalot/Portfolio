import {
  arch,
  battlement,
  frontTone,
  groupFaces,
  type Face,
  type Faces,
} from '@/lib/scene/minasTirith/faces';
import { QUARTER, tiers, type Tier } from '@/lib/scene/minasTirith/tiers';
import { tower, type Crown, type TowerShape } from '@/lib/scene/minasTirith/towers';
import { polyline, type Point } from '@/lib/scene/sceneGeometry';
import { paths, picker, type Pick } from '@/lib/scene/stone/carve';

export interface Block {
  faces: Faces;
  windows: string;
}

export interface Terrace {
  key: number;
  back: Block;
  front: Block;
  wall: { faces: Faces; niches: string; courses: string };
  towers: Block;
}

interface Row {
  height: readonly [number, number];
  width: readonly [number, number];
  gap: readonly [number, number];
  sink: number;
}

const BACK: Row = { height: [16, 40], width: [9, 21], gap: [1, 15], sink: 4 };
const FRONT: Row = { height: [7, 17], width: [10, 24], gap: [0, 10], sink: 6 };

function block(shapes: readonly TowerShape[]): Block {
  return {
    faces: groupFaces(shapes.flatMap(({ faces }) => faces)),
    windows: paths(shapes.flatMap(({ windows }) => windows)),
  };
}

function crownFor(pick: Pick, slender: boolean): Crown {
  const roll = pick(0, 1);
  if (slender) return roll < 0.2 ? 'cone' : 'battlement';
  return roll < 0.5 ? 'gable' : 'battlement';
}

function houses({ site, at }: Tier, row: Row, pick: Pick): Block {
  const shapes: TowerShape[] = [];
  const end = site.x + site.half * 0.985;
  let x = site.x - site.half * 0.985;
  while (x < end - row.width[0]) {
    const width = Math.min(pick(...row.width), end - x);
    const turn = Math.asin((x + width / 2 - site.x) / site.half) / QUARTER;
    const foot = at(turn)[1] + row.sink;
    const height = pick(...row.height) * (0.72 + 0.28 * Math.cos(turn * QUARTER));
    const crown = crownFor(pick, height > width * 2.2);
    shapes.push(tower({ x, width, top: foot - height, foot, crown }));
    x += width + pick(...row.gap);
  }
  return block(shapes);
}

const spread = (count: number) =>
  Array.from({ length: count }, (_, index) => -0.94 + (1.88 * index) / (count - 1));

function turrets({ site, at }: Tier, pick: Pick): Block {
  const shapes = spread(site.turrets).map((turn, index, all) => {
    const edge = index === 0 || index === all.length - 1;
    const [x, y] = at(turn);
    const width = edge ? 14 : 9 + 10 * Math.cos(turn * QUARTER);
    const rise = edge ? pick(30, 48) : pick(4, 14);
    const crown: Crown = edge && pick(0, 1) < 0.25 ? 'cone' : 'battlement';
    return tower({ x: x - width / 2, width, top: y - rise, foot: at(turn, 1)[1], crown, flare: 2 });
  });
  return block(shapes);
}

const STEPS = 28;
const turns = Array.from({ length: STEPS + 1 }, (_, index) => -1 + (2 * index) / STEPS);

function wallFaces({ at }: Tier): Face[] {
  return turns.slice(1).flatMap((turn, index): Face[] => {
    const from = turns[index];
    const [left, right] = [at(from), at(turn)];
    const tone = turn > 0.78 ? 'pale' : frontTone(left[0]);
    const teeth = battlement(
      { x: left[0], width: right[0] - left[0], top: (left[1] + right[1]) / 2 },
      3.4,
    );
    const face: Point[] = [at(from, 1), left, right, at(turn, 1)];
    return [
      { tone, line: teeth },
      { tone: turn < -0.72 ? 'deep' : tone, line: face },
    ];
  });
}

function niches({ site, at }: Tier): Point[][] {
  const count = Math.round(site.half / 7);
  return Array.from({ length: count }, (_, index) => {
    const turn = -0.9 + (1.8 * (index + 0.5)) / count;
    const width = 5.4 * Math.cos(turn * QUARTER) + 0.8;
    const [x, top] = at(turn, 0.2);
    return arch({ x: x - width / 2, width, top, foot: at(turn, 0.62)[1] });
  });
}

const course = ({ at }: Tier, down: number) => polyline(turns.map((turn) => at(turn, down)));

function terrace(tier: Tier): Terrace {
  const pick = picker(tier.site.seed);
  const back = houses(tier, BACK, pick);
  const front = houses(tier, FRONT, pick);
  const towers = turrets(tier, pick);
  return {
    key: tier.site.seed,
    back,
    front,
    wall: {
      faces: groupFaces(wallFaces(tier)),
      niches: paths(niches(tier)),
      courses: course(tier, 0.12) + course(tier, 0.7),
    },
    towers,
  };
}

export const terraces = tiers.map(terrace);
