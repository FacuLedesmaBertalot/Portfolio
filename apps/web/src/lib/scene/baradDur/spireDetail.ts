import { paths, picker } from '@/lib/scene/baradDur/model';
import { masonry, type Band } from '@/lib/scene/baradDur/piers';
import { num, type Point } from '@/lib/scene/sceneGeometry';

// Los detalles de la aguja (unidades del modelo): la jaula de costillas de la corona, el anillo
// de púas y arcos en punta del fuste, y los tramos de pilares que bajan hasta la fortaleza.

/** Un punto entre `a` y `b` (`t` de 0 a 1). */
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * La jaula de la corona: costillas que bajan del borde de la cúpula, se juntan hacia abajo y se
 * curvan apenas hacia afuera. Cada una es una hendija oscura con el filo izquierdo con luz.
 */
function cage(count: number) {
  const ribs = Array.from({ length: count }, (_, index) => {
    const t = index / (count - 1);
    const arch = Math.sin(Math.PI * t);
    const top: Point = [mix(302, 422, t), 196 - 14 * arch];
    const bottom: Point = [mix(334, 390, t), 294 - 4 * arch];
    const bend: Point = [mix(top[0], bottom[0], 0.3) + (t - 0.5) * 22, mix(top[1], bottom[1], 0.5)];
    return { top, bend, bottom };
  });
  const curve = (shift: number) =>
    ribs
      .map(
        ({ top, bend, bottom }) =>
          `M${num(top[0] + shift)} ${num(top[1])}Q${num(bend[0] + shift)} ${num(bend[1])} ${num(
            bottom[0] + shift,
          )} ${num(bottom[1])}`,
      )
      .join('');
  const rim = ribs.map(({ top }) => `${num(top[0])} ${num(top[1])}`).join('L');
  return { grooves: curve(0), lights: curve(1.6), rim: `M${rim}` };
}

const ribs = cage(26);

/** La corona: costillas, el borde de la cúpula y la ventana grande que mira al frente. */
export const crownDetail = {
  grooves: ribs.grooves,
  lights: ribs.lights,
  rim: ribs.rim,
  window: paths([
    [
      [351, 300],
      [351, 282],
      [361, 270],
      [371, 282],
      [371, 300],
    ],
  ]),
};

/** El anillo del fuste: una corona de púas apretadas y, debajo, una hilera de arcos en punta. */
function ring() {
  const pick = picker(503);
  const teeth = Array.from({ length: 17 }, (_, index): Point[] => {
    const x = 305 + index * 6.4;
    const tip = 346 - pick(0, 8);
    return [
      [x, 384],
      [x + 1, 362],
      [x + 2.7, tip],
      [x + 4.4, 362],
      [x + 5.4, 384],
    ];
  });
  const arches = Array.from({ length: 9 }, (_, index): Point[] => {
    const x = 303 + index * 12.6;
    return [
      [x + 2, 398],
      [x + 2, 391],
      [x + 6.3, 384],
      [x + 10.6, 391],
      [x + 10.6, 398],
    ];
  });
  return { teeth: paths(teeth), arches: paths(arches) };
}

export const spireRing = ring();

/** Los tramos de pilares, de arriba abajo: cada uno más ancho y con pilares más gruesos. */
const BANDS: readonly Band[] = [
  { top: 300, bottom: 352, left: 312, right: 404, width: [5, 9], spires: 0.1, seed: 521 },
  { top: 400, bottom: 474, left: 298, right: 418, width: [5, 10], spires: 0.35, seed: 523 },
  { top: 474, bottom: 568, left: 282, right: 430, width: [6, 11], spires: 0.3, seed: 541 },
  { top: 568, bottom: 664, left: 278, right: 438, width: [6, 12], spires: 0.35, seed: 547 },
  { top: 664, bottom: 770, left: 268, right: 448, width: [7, 13], spires: 0.3, seed: 557 },
  { top: 770, bottom: 960, left: 258, right: 456, width: [7, 14], spires: 0.3, seed: 563 },
];

export const spireMasonry = masonry(BANDS);
