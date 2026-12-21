import type { Drifting } from '@/lib/scene/sceneAtmosphere';
import { round, seeded } from '@/lib/scene/sceneGeometry';

interface MistField {
  span: readonly [start: number, end: number];
  y: readonly [top: number, bottom: number];
  width: readonly [min: number, max: number];
  height: readonly [min: number, max: number];
  gap: readonly [min: number, max: number];
  seconds: readonly [min: number, max: number];
  seed: number;
}

interface MistPuff {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

export interface MistBank extends Drifting {
  x: number;
  puffs: readonly MistPuff[];
}

type Pick = (range: readonly [number, number]) => number;

interface BankShape {
  x: number;
  y: number;
  width: number;
  height: number;
}

const PUFFS = 9;

function bankPuffs(pick: Pick, { x, y, width, height }: BankShape) {
  const lean = pick([-0.4, 0.4]) * height;
  const crest = pick([-0.25, 0.25]);
  const body: MistPuff = {
    cx: round(x + crest * width * 0.4),
    cy: round(y - height * 0.12),
    rx: round(width * 0.56),
    ry: round(height * 0.62),
  };
  const puffs = Array.from({ length: PUFFS }, (_, index): MistPuff => {
    const along = (index / (PUFFS - 1) - 0.5) * 0.8 + pick([-0.04, 0.04]);
    const swell = Math.max(0.42, 1 - 2.2 * (along - crest) ** 2 - Math.abs(along) * 0.5);
    return {
      cx: round(x + along * width),
      cy: round(y + along * lean - pick([0, 0.6]) * height * swell),
      rx: round(width * swell * pick([0.17, 0.27])),
      ry: round(height * swell * pick([0.4, 0.66])),
    };
  });
  return [body, ...puffs];
}

export function mistBanks({ span, y, width, height, gap, seconds, seed }: MistField): MistBank[] {
  const random = seeded(seed);
  const pick: Pick = ([min, max]) => min + random() * (max - min);
  const banks: MistBank[] = [];
  let start = span[0];
  while (start < span[1]) {
    const long = pick(width);
    const shape = { x: round(start + long / 2), y: pick(y), width: long, height: pick(height) };
    banks.push({
      x: shape.x,
      puffs: bankPuffs(pick, shape),
      duration: `${String(Math.round(pick(seconds)))}s`,
      reverse: banks.length % 2 === 1,
    });
    start += long + pick(gap);
  }
  return banks;
}
