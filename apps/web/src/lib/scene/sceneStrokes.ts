import { blob, num, seeded, type Point } from '@/lib/scene/sceneGeometry';

// Trazos a lápiz y a pluma. Cada función devuelve un solo `path` con cientos de trazos: es un
// solo elemento SVG, se dibuja una vez y no se anima.

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

type Random = () => number;

/** Un número entre el mínimo y el máximo de un rango. */
function between(random: Random, [min, max]: readonly [min: number, max: number]): number {
  return min + random() * (max - min);
}

function range(count: number): number[] {
  return Array.from({ length: count }, (_, index) => index);
}

/**
 * Dibuja cada elemento con el mismo generador al azar, en orden, y junta los trazos en un solo
 * `path`. El resultado depende solo de `seed`: el paisaje sale igual cada vez.
 */
function drawEach<T>(
  seed: number,
  items: readonly T[],
  draw: (item: T, random: Random) => string,
): string {
  const random = seeded(seed);
  return items.map((item) => draw(item, random)).join('');
}

interface HatchOptions {
  count: number;
  seed: number;
  /** Corrimiento horizontal por unidad de largo: positivo baja a la derecha, negativo a la izquierda. */
  lean: number;
  /** Largo mínimo y máximo de cada trazo. */
  length?: readonly [min: number, max: number];
}

/**
 * Sombreado a lápiz: grupos de tres a cinco trazos paralelos y juntos, como se sombrea a mano,
 * que siguen la pendiente. `count` es la cantidad de grupos. Se recorta con un `clipPath` a la
 * forma que sombrea.
 */
export function hatch(box: Box, { count, seed, lean, length = [10, 34] }: HatchOptions): string {
  return drawEach(seed, range(count), (_, random) => {
    const x = box.x + random() * box.width;
    const y = box.y + random() * box.height;
    const size = between(random, length);
    const dx = num(size * (lean + (random() - 0.5) * 0.2));
    const lines = 3 + Math.floor(random() * 3);
    return range(lines)
      .map((line) => {
        const shorter = size * (0.75 + random() * 0.25);
        return `M${num(x + line * 2.6)} ${num(y + line * 0.8)}l${dx} ${num(shorter)}`;
      })
      .join('');
  });
}

interface GullyOptions {
  seed: number;
  /** Cada cuántos puntos de la cresta nace una grieta. */
  every: number;
  /** Largo mínimo y máximo. */
  length: readonly [min: number, max: number];
  lean: number;
}

/**
 * Grietas: trazos quebrados y cortados que bajan desde la cresta, como las marcas de pluma sobre
 * la roca en las acuarelas de montaña. Cada grieta son dos tramos con un hueco en el medio.
 */
export function gullies(line: readonly Point[], { seed, every, length, lean }: GullyOptions) {
  const starts = line.filter((_, index) => index % every === 0);
  return drawEach(seed, starts, ([x, y], random) => {
    const total = between(random, length);
    const step = (share: number) => {
      const dy = total * share;
      return `${num(dy * (lean + (random() - 0.5) * 0.7))} ${num(dy)}`;
    };
    const top = `M${num(x)} ${num(y + 2 + random() * 5)}l${step(0.35)}l${step(0.2)}`;
    return `${top}m${step(0.12)}l${step(0.33)}`;
  });
}

/**
 * Pasto: briznas finas, casi verticales e inclinadas por el viento. Hay más y son más largas
 * abajo, cerca del que mira, y menos y más cortas hacia el horizonte: la perspectiva sale sola.
 */
export function grass(box: Box, { count, seed }: { count: number; seed: number }): string {
  return drawEach(seed, range(count), (_, random) => {
    const depth = Math.sqrt(random());
    const size = 2 + depth * depth * 16 * (0.5 + random() * 0.7);
    const start = `M${num(box.x + random() * box.width)} ${num(box.y + depth * box.height)}`;
    return `${start}l${num((random() - 0.35) * size * 0.35)} ${num(-size)}`;
  });
}

/**
 * Pinceladas secas: trazos largos y casi horizontales, como el pincel arrastrado sobre la
 * llanura. Dan la dirección del terreno sin dibujar nada en particular.
 */
export function streaks(box: Box, { count, seed }: { count: number; seed: number }): string {
  return drawEach(seed, range(count), (_, random) => {
    const depth = random();
    const length = 20 + depth * 90 * (0.5 + random());
    const start = `M${num(box.x + random() * box.width)} ${num(box.y + depth * box.height)}`;
    return `${start}l${num(length)} ${num((random() - 0.5) * 3)}`;
  });
}

interface ScatterOptions {
  count: number;
  seed: number;
  /** Tamaño mínimo y máximo (ancho) de cada pieza. */
  size: readonly [min: number, max: number];
}

/**
 * Lascas: cuñas chicas y oscuras debajo de las salientes de la roca. Cientos de ellas, en un
 * solo `path`, dan la textura quebrada de una pared de piedra sin dibujarla entera.
 */
export function shards(box: Box, { count, seed, size }: ScatterOptions): string {
  return drawEach(seed, range(count), (_, random) => {
    const width = between(random, size);
    const drop = width * (0.06 + random() * 0.1);
    const tilt = (random() - 0.5) * 0.4;
    const start = `M${num(box.x + random() * box.width)} ${num(box.y + random() * box.height)}`;
    const back = `l${num(-width * (0.55 + random() * 0.3))} ${num(drop)}`;
    return `${start}l${num(width)} ${num(width * tilt)}${back}z`;
  });
}

/**
 * Manchas de agua: formas blandas e irregulares, como el pigmento que se junta al secarse.
 * Rompen las superficies planas sin que se note el dibujo.
 */
export function blooms(box: Box, { count, seed, size }: ScatterOptions): string {
  return drawEach(seed, range(count), (index, random) => {
    const width = between(random, size);
    const center: Point = [box.x + random() * box.width, box.y + random() * box.height];
    return blob(center, [width, width * (0.35 + random() * 0.3)], {
      seed: seed + index,
      wobble: 0.5,
    });
  });
}
