import { bezier } from '@/lib/scene/shapes/curves';
import { points, roughen, type Point } from '@/lib/scene/sceneGeometry';

const STEPS = 8;

export function smooth(knots: readonly Point[]): Point[] {
  const line = knots.slice(0, -1).flatMap((from, index) => {
    const to = knots[index + 1];
    const before = knots[index - 1] ?? from;
    const after = knots[index + 2] ?? to;
    return bezier(
      [
        from,
        [from[0] + (to[0] - before[0]) / 6, from[1] + (to[1] - before[1]) / 6],
        [to[0] - (after[0] - from[0]) / 6, to[1] - (after[1] - from[1]) / 6],
        to,
      ],
      STEPS,
    ).slice(0, -1);
  });
  return [...line, ...knots.slice(-1)];
}

interface RollingOptions {
  seed: number;
  amplitude?: number;
}

export const rolling = (text: string, { seed, amplitude = 3 }: RollingOptions) =>
  roughen(smooth(points(text)), { depth: 1, amplitude, seed });
