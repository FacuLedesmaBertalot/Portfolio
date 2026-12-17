import { closed, roughen, seeded, type Point } from '@/lib/scene/sceneGeometry';

export const MODEL_FIT = 'translate(188.7 -21.9) scale(0.86)';

export const EYE: Point = [362, 104];

export type Pick = (from: number, to: number) => number;

export function picker(seed: number): Pick {
  const random = seeded(seed);
  return (from, to) => from + random() * (to - from);
}

function area(line: readonly Point[]): number {
  return line.reduce((sum, [x1, y1], index) => {
    const [x2, y2] = line[(index + 1) % line.length];
    return sum + x1 * y2 - x2 * y1;
  }, 0);
}

export function shape(line: readonly Point[], seed: number, amplitude = 1.5): Point[] {
  const rough = roughen([...line, line[0]], {
    depth: amplitude > 4 ? 3 : 2,
    amplitude,
    seed,
  }).slice(0, -1);
  return area(rough) < 0 ? rough.reverse() : rough;
}

export const paths = (shapes: readonly (readonly Point[])[]) => shapes.map(closed).join('');

export type Tone = 'lit' | 'mid' | 'dark';

const LIGHT: Point = [-0.6, -0.8];

export function toneOf([fromX, fromY]: Point, [toX, toY]: Point): Tone {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const facing = (dx * LIGHT[0] + dy * LIGHT[1]) / (Math.hypot(dx, dy) || 1);
  if (facing > 0.3) return 'lit';
  if (facing < -0.25) return 'dark';
  return 'mid';
}
