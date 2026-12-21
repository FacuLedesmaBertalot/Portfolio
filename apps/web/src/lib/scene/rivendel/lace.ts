import { pointedArc, ring } from '@/lib/scene/rivendel/curves';
import { stroke, type Mark } from '@/lib/scene/rivendel/marks';
import type { Point } from '@/lib/scene/sceneGeometry';

export interface LaceBay {
  x: number;
  width: number;
  spring: number;
  rise: number;
  foot: number;
}

const weave = (outer: readonly Point[], inner: readonly Point[]): Point[][] =>
  outer.slice(1).flatMap((_, index) => [
    [outer[index], inner[index + 1]],
    [inner[index], outer[index + 1]],
  ]);

export function laceVault({ x, width, spring, rise, foot }: LaceBay): Mark[] {
  const outer = pointedArc({ x, width, spring, rise });
  const middle = pointedArc({ x: x + 5, width: width - 10, spring, rise: rise * 0.8 });
  const inner = pointedArc({ x: x + 10, width: width - 20, spring, rise: rise * 0.6 });
  const behind = pointedArc({
    x: x + 13,
    width: width - 12,
    spring: spring - 4,
    rise: rise * 0.72,
  });
  const axis = x + width / 2;
  const post = (at: number): Point[] => [
    [at, foot],
    [at, spring - 2],
  ];
  return [
    stroke('back', behind, post(x + 13), post(x + width - 13)),
    stroke('fine', ...weave(outer, middle), ...weave(middle, inner)),
    stroke('rib', inner, outer, [
      [axis, spring - rise],
      [axis, spring - rise - 12],
    ]),
    stroke('fine', ring([axis, spring - rise * 0.7], 3.4)),
  ];
}

export function lacePost(x: number, spring: number, foot: number): Mark {
  return stroke(
    'beam',
    [
      [x, foot],
      [x, spring],
    ],
    [
      [x - 6, spring - 7],
      [x, spring + 2],
      [x + 6, spring - 7],
    ],
  );
}
