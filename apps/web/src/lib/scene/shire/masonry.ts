import { picker, shape } from '@/lib/scene/stone/carve';
import { closed, num, polyline, round, type Point } from '@/lib/scene/sceneGeometry';

const onCircle = ([x, y]: Point, radius: number, angle: number): Point => [
  round(x + Math.cos(angle) * radius),
  round(y + Math.sin(angle) * radius),
];

export function oval([x, y]: Point, rx: number, ry = rx): string {
  const wide = num(rx * 2);
  const arc = `a${num(rx)} ${num(ry)} 0 1 0`;
  return `M${num(x - rx)} ${num(y)}${arc} ${wide} 0${arc} -${wide} 0Z`;
}

interface WedgeOptions {
  inner: number;
  outer: number;
  turn: readonly [from: number, to: number];
  count: number;
  seed: number;
}

export function wedges(center: Point, { inner, outer, turn, count, seed }: WedgeOptions) {
  const pick = picker(seed);
  const [from, to] = turn;
  const step = (to - from) / count;
  return Array.from({ length: count }, (_, index) => {
    const start = from + step * index + 0.012;
    const end = from + step * (index + 1) - 0.012;
    const reach = outer + pick(-7, 9);
    return closed(
      shape(
        [
          onCircle(center, inner, start),
          onCircle(center, reach, start),
          onCircle(center, reach + 3, (start + end) / 2),
          onCircle(center, reach, end),
          onCircle(center, inner, end),
        ],
        seed + index,
        2,
      ),
    );
  });
}

interface CourseOptions {
  x: readonly [from: number, to: number];
  y: readonly [from: number, to: number];
  tall: number;
  long: readonly [min: number, max: number];
  seed: number;
}

export function courses({ x: [left, right], y: [top, foot], tall, long, seed }: CourseOptions) {
  const pick = picker(seed);
  const joints: string[] = [];
  const stones: string[] = [];
  for (let y = top; y < foot; y += tall) {
    joints.push(
      polyline([
        [left, round(y)],
        [(left + right) / 2, round(y + pick(-3, 3))],
        [right, round(y)],
      ]),
    );
    for (let x = left + pick(0, long[0]); x < right; x += pick(...long)) {
      joints.push(`M${num(x)} ${num(y)}l${num(pick(-2, 2))} ${num(tall)}`);
      if (pick(0, 1) > 0.62) {
        stones.push(
          `M${num(x + 2)} ${num(y + 2)}h${num(long[0] * 0.8)}v${num(tall - 4)}h-${num(long[0] * 0.8)}z`,
        );
      }
    }
  }
  return { joints: joints.join(''), stones: stones.join('') };
}
