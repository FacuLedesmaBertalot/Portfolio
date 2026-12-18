import { EYE } from '@/lib/scene/baradDur/model';
import { paths, picker, shape } from '@/lib/scene/stone/carve';
import { closed, num, polyline, type Point } from '@/lib/scene/sceneGeometry';

const [CX, CY] = EYE;

const ALMOND = { rx: 60, ry: 32, tilt: -0.05 } as const;

interface Flame {
  size: number;
  ragged: number;
  shift: Point;
  seed: number;
}

/** El contorno de una capa de la llama: una almendra con las puntas afiladas y el borde en lenguas. */
function almond({ size, ragged, shift, seed }: Flame): Point[] {
  const pick = picker(seed);
  const steps = 96;
  return Array.from({ length: steps }, (_, index): Point => {
    const angle = (index / steps) * Math.PI * 2;
    const sin = Math.sin(angle);
    const lens = sin * (0.45 + 0.55 * Math.abs(sin));
    const lick = index % 2 === 0 ? pick(0, ragged) : -pick(0, ragged * 0.5);
    const x = Math.cos(angle) * ALMOND.rx * size * (1 + lick * 0.5);
    const y = lens * ALMOND.ry * size * (1 + lick);
    return [CX + shift[0] + x, CY + shift[1] + y + x * ALMOND.tilt];
  });
}

/** Las capas de la llama, de afuera hacia adentro: brasa, fuego, oro y el centro casi blanco. */
export const eyeFlames = {
  ember: closed(almond({ size: 1, ragged: 0.14, shift: [0, 0], seed: 701 })),
  fire: closed(almond({ size: 0.91, ragged: 0.12, shift: [2, -1], seed: 709 })),
  gold: closed(almond({ size: 0.8, ragged: 0.22, shift: [-2, 1], seed: 719 })),
  core: closed(almond({ size: 0.34, ragged: 0.4, shift: [-2, 0], seed: 727 })),
} as const;

/** Vetas de fuego que salen de la pupila hacia el borde: la llama no es pareja. */
export const eyeVeins = (() => {
  const pick = picker(731);
  return Array.from({ length: 16 }, (_, index) => {
    const angle = (index / 16) * Math.PI * 2 + pick(-0.15, 0.15);
    const from = pick(0.25, 0.4);
    const to = pick(0.6, 0.9);
    const at = (reach: number): Point => [
      CX + Math.cos(angle) * ALMOND.rx * reach,
      CY + Math.sin(angle) * ALMOND.ry * reach,
    ];
    return polyline([at(from), at(to)]);
  }).join('');
})();

/** La luz tenue alrededor del Ojo: la misma almendra, apenas agrandada y sin lenguas. */
export const eyeAura = closed(almond({ size: 1.16, ragged: 0.06, shift: [0, 0], seed: 733 }));

/** La pupila: una raja vertical, finita en las puntas. */
export const eyePupil = (() => {
  const top = CY - 18;
  const bottom = CY + 14;
  const x = CX - 2;
  return `M${num(x)} ${num(top)}Q${num(x + 8)} ${num(CY - 2)} ${num(x + 1)} ${num(bottom)}Q${num(
    x - 7,
  )} ${num(CY - 2)} ${num(x)} ${num(top)}Z`;
})();

const OUTER: readonly Point[] = [
  [314, 84],
  [311, 98],
  [307, 114],
  [304, 128],
  [298, 134],
  [303, 140],
  [303, 154],
  [305, 166],
  [308, 178],
  [313, 189],
];
const INNER: readonly Point[] = [
  [346, 188],
  [336, 177],
  [328, 162],
  [323, 146],
  [320, 128],
  [318, 108],
];
const LEFT_HORN = [...OUTER, [330, 191] as Point, ...INNER];
const mirror = (line: readonly Point[]) => line.map(([x, y]): Point => [723 - x, y - 2]);

export const horns = paths([shape(LEFT_HORN, 741, 0.8), shape(mirror(LEFT_HORN), 743, 0.8)]);

export const hornShade = paths([
  [OUTER[0], ...[...INNER].reverse(), [330, 191], [324, 178], [317, 160], [313, 140], [312, 118]],
  mirror([OUTER[0], ...OUTER.slice(1), [318, 188], [314, 172], [312, 156], [313, 136], [316, 112]]),
]);

export const hornRims = [[OUTER[0], INNER[5], INNER[4]], mirror([OUTER[0], INNER[5], INNER[4]])]
  .map(polyline)
  .join('');

export const hornLights = [OUTER, mirror(INNER)].map(polyline).join('');
