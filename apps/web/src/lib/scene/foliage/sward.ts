import { crossY } from '@/lib/scene/shapes/curves';
import { closed, num, round, type Point } from '@/lib/scene/sceneGeometry';
import { picker } from '@/lib/scene/stone/carve';

type Range = readonly [min: number, max: number];

interface SwardOptions {
  span: Range;
  depth: Range;
  count: number;
  size: Range;
  lean: number;
  seed: number;
}

export function sward(line: readonly Point[], options: SwardOptions): string {
  const { span, depth, count, size, lean, seed } = options;
  const pick = picker(seed);
  return Array.from({ length: count }, () => {
    const x = pick(...span);
    const y = crossY(line, x) + pick(...depth);
    const long = pick(...size);
    return Array.from({ length: 4 }, (_, blade) => {
      const start = `M${num(x + blade * long * 0.32)} ${num(y + pick(-2, 2))}`;
      return `${start}l${num(long * (lean + pick(-0.18, 0.18)))} ${num(-long * pick(0.6, 1))}`;
    }).join('');
  }).join('');
}

interface FringeOptions {
  drop: Range;
  step: number;
  seed: number;
}

export function fringe(line: readonly Point[], { drop, step, seed }: FringeOptions): string {
  const pick = picker(seed);
  const start = line[0][0];
  const end = line[line.length - 1][0];
  const teeth: Point[] = [];
  for (let x = start; x < end; x += step * pick(0.6, 1.4)) {
    const y = crossY(line, x);
    teeth.push([round(x), round(y + 2)], [round(x + step * 0.3), round(y + pick(...drop))]);
  }
  return closed([...line.toReversed(), ...teeth]);
}

interface FleckOptions {
  count: number;
  size: Range;
  seed: number;
}

export function flecks(at: (pick: (from: number, to: number) => number) => Point, o: FleckOptions) {
  const pick = picker(o.seed);
  return Array.from({ length: o.count }, () => {
    const [x, y] = at(pick);
    const r = pick(...o.size);
    const d = num(r * 2);
    return `M${num(x - r)} ${num(y)}a${num(r)} ${num(r * 0.8)} 0 1 0 ${d} 0a${num(r)} ${num(r * 0.8)} 0 1 0 -${d} 0`;
  }).join('');
}
