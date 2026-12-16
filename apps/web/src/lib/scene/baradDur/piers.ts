import { paths, picker, type Pick } from '@/lib/scene/baradDur/model';
import { num, type Point } from '@/lib/scene/sceneGeometry';

// La mampostería de la miniatura: tramos de pilares angostos y apretados, con hendijas oscuras
// entre uno y otro, remates en punta a distintas alturas, ventanas finitas y cornisas cortadas.
// Cada pilar tiene el filo izquierdo con luz. Se pinta recortada a la forma que cubre.

/** Un tramo de pilares, en unidades del modelo. */
export interface Band {
  top: number;
  bottom: number;
  left: number;
  right: number;
  /** El ancho mínimo y máximo de cada pilar. */
  width: readonly [number, number];
  /** Cuántos pilares (de 0 a 1) asoman un remate en punta por encima del tramo. */
  spires: number;
  seed: number;
}

/** Lo que se dibuja de un tramo, separado por cómo se pinta. */
export interface Masonry {
  /** Las caras de los pilares (tono medio), las de los hundidos y la franja que mira a la luz. */
  faces: string;
  sunk: string;
  lit: string;
  /** Los filos con luz (trazo claro). */
  lights: string;
  /** Ventanas y cornisas en sombra (relleno y trazo oscuro). */
  windows: string;
  ledges: string;
}

interface Pier {
  x: number;
  width: number;
}

/**
 * Los pilares de un tramo, de izquierda a derecha, con su hendija oscura entre uno y otro: casi
 * todos angostos y, cada tanto, un contrafuerte del doble de ancho.
 */
function columns({ left, right, width }: Band, pick: Pick): Pier[] {
  const result: Pier[] = [];
  let x = left;
  while (x < right) {
    const size = pick(0, 1) < 0.25 ? pick(width[1], width[1] * 1.8) : pick(width[0], width[1]);
    result.push({ x, width: size });
    x += size + pick(1.6, 4.4);
  }
  return result;
}

/** Una ventana angosta con el remate en punta, con el borde de arriba en `top`. */
function slit(center: number, top: number, [width, height]: readonly [number, number]): Point[] {
  const half = width / 2;
  return [
    [center - half, top + height],
    [center - half, top + half * 1.6],
    [center, top],
    [center + half, top + half * 1.6],
    [center + half, top + height],
  ];
}

const line = (from: Point, to: Point) =>
  `M${num(from[0])} ${num(from[1])}L${num(to[0])} ${num(to[1])}`;

/** Las ventanas de un pilar: ranuras finitas y, en los contrafuertes anchos, nichos en punta. */
function openings({ x, width }: Pier, [top, bottom]: readonly [number, number], pick: Pick) {
  const center = x + width / 2;
  const height = bottom - top;
  const rows = Math.max(1, Math.round(height / 30));
  return Array.from({ length: rows }, (_, row) => {
    const y = top + 8 + (row + pick(0.1, 0.6)) * ((height - 16) / rows);
    if (pick(0, 1) > 0.6) return [];
    const size: readonly [number, number] =
      width > 10 ? [width * 0.5, pick(12, 24)] : [Math.min(width * 0.36, 3.2), pick(7, 16)];
    return slit(center, y - 10, size);
  }).filter((window) => window.length > 0);
}

/**
 * Un pilar: su cara con remate, la franja con luz, el filo y sus cornisas. Algunos quedan hundidos
 * (sin luz, en el tono de la sombra) y otros son contrafuertes largos que bajan hasta el tramo de
 * abajo: así los tramos no se leen como pisos parejos.
 */
function pier(column: Pier, band: Band, pick: Pick) {
  const { x, width } = column;
  const top = band.top + pick(-8, 14);
  const bottom = band.bottom + (pick(0, 1) < 0.2 ? pick(30, 70) : pick(0, 14));
  const center = x + width / 2;
  const rise = pick(0, 1) < band.spires ? pick(6, 18) : pick(-1, 4);
  const sunk = pick(0, 1) < 0.28;
  const face: Point[] = [
    [x, bottom],
    [x, top + 3],
    [center, top - rise],
    [x + width, top + 3],
    [x + width, bottom],
  ];
  const sliver = Math.max(1.2, width * 0.28);
  const lit: Point[] = [
    [x, bottom],
    [x, top + 3],
    [x + sliver, top + 3 - (rise * sliver * 2) / width],
    [x + sliver, bottom],
  ];
  const lights = [
    line([x + 0.6, top + 4], [x + 0.6, bottom]),
    line([x, top + 3], [center, top - rise]),
  ];
  const ledges = Array.from({ length: Math.max(1, Math.round((bottom - top) / 34)) }, () => {
    const y = top + pick(8, bottom - top - 4);
    return line([x, y], [x + width, y]);
  });
  return {
    face: sunk ? [] : face,
    sunk: sunk ? face : [],
    lit: sunk ? [] : lit,
    lights: sunk ? [] : lights,
    windows: openings(column, [top, bottom], pick),
    ledges,
  };
}

/** Balcones: cornisas en sombra que cruzan varios pilares a alturas sueltas. */
function balconies(band: Band, pick: Pick) {
  const count = Math.round((band.bottom - band.top) / 40);
  return Array.from({ length: count }, () => {
    const y = pick(band.top + 10, band.bottom - 6);
    const from = pick(band.left, band.right - 30);
    const to = Math.min(band.right, from + pick(20, 60));
    return line([from, y], [to, y]);
  });
}

/** Los tramos de pilares, listos para pintar (ver `Masonry`). */
export function masonry(bands: readonly Band[]): Masonry {
  const piers = bands.flatMap((band) => {
    const pick = picker(band.seed);
    return columns(band, pick).map((column) => pier(column, band, pick));
  });
  const ledges = bands.flatMap((band) => balconies(band, picker(band.seed + 1)));
  return {
    faces: paths(piers.map(({ face }) => face).filter((face) => face.length > 0)),
    sunk: paths(piers.map(({ sunk }) => sunk).filter((face) => face.length > 0)),
    lit: paths(piers.map(({ lit }) => lit).filter((face) => face.length > 0)),
    lights: piers.flatMap(({ lights }) => lights).join(''),
    windows: paths(piers.flatMap(({ windows }) => windows)),
    ledges: [...piers.flatMap(({ ledges }) => ledges), ...ledges].join(''),
  };
}
