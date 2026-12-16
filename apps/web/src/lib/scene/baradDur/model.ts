import { closed, roughen, seeded, type Point } from '@/lib/scene/sceneGeometry';

// Barad-dûr se dibuja en las unidades de su modelo: la foto de la miniatura de referencia, de
// 683 × 1200, con el Ojo en x 362 y el borde de roca del pie en y 1120. `MODEL_FIT` la ubica en
// la escena (`TOWER_VIEW`, 1000 × 1000): el Ojo arriba al centro (x 500, y 67) y la torre entera,
// hasta la roca del pie (y 941), sobre la meseta. La luz viene de arriba a la izquierda.

export const MODEL_FIT = 'translate(188.7 -21.9) scale(0.86)';

/** El centro del Ojo, entre las puntas de los dos cuernos. */
export const EYE: Point = [362, 104];

/** Un número al azar entre `from` y `to`, de un generador con semilla. */
export type Pick = (from: number, to: number) => number;

export function picker(seed: number): Pick {
  const random = seeded(seed);
  return (from, to) => from + random() * (to - from);
}

/** El área con signo: sirve para que todas las formas giren igual. */
function area(line: readonly Point[]): number {
  return line.reduce((sum, [x1, y1], index) => {
    const [x2, y2] = line[(index + 1) % line.length];
    return sum + x1 * y2 - x2 * y1;
  }, 0);
}

/**
 * Una forma cerrada con el filo apenas irregular y siempre en el mismo sentido: con la regla
 * `nonzero`, dos formas que se pisan en sentidos opuestos dejarían un hueco.
 */
export function shape(line: readonly Point[], seed: number, amplitude = 1.5): Point[] {
  const rough = roughen([...line, line[0]], {
    depth: amplitude > 4 ? 3 : 2,
    amplitude,
    seed,
  }).slice(0, -1);
  return area(rough) < 0 ? rough.reverse() : rough;
}

/** Varias formas en un solo `path`. */
export const paths = (shapes: readonly (readonly Point[])[]) => shapes.map(closed).join('');

/** Las tres caras de la piedra: la que mira a la luz, la de costado y la que le da la espalda. */
export type Tone = 'lit' | 'mid' | 'dark';

// Hacia dónde está la luz (arriba a la izquierda), como vector unitario.
const LIGHT: Point = [-0.6, -0.8];

/** La cara de una laja según hacia dónde mira, desde la cumbre de la roca hacia su filo. */
export function toneOf([fromX, fromY]: Point, [toX, toY]: Point): Tone {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const facing = (dx * LIGHT[0] + dy * LIGHT[1]) / (Math.hypot(dx, dy) || 1);
  if (facing > 0.3) return 'lit';
  if (facing < -0.25) return 'dark';
  return 'mid';
}
