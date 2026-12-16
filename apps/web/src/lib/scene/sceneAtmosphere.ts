// Nubes y bruma. Cada nube es un racimo de manchas suaves que se pisan, como pinceladas de agua:
// abajo las grises (la panza en sombra), arriba las claras (el borde que toma la luz).

export type PuffTone = 'lit' | 'shade';

interface Puff {
  dx: number;
  dy: number;
  rx: number;
  ry: number;
  tone: PuffTone;
}

/** La forma de una nube, centrada en 0,0. Se ubica y se escala con cada `CloudBank`. */
export const cloudPuffs: readonly Puff[] = [
  { dx: -150, dy: 24, rx: 110, ry: 30, tone: 'shade' },
  { dx: 0, dy: 30, rx: 170, ry: 34, tone: 'shade' },
  { dx: 150, dy: 22, rx: 110, ry: 28, tone: 'shade' },
  { dx: -120, dy: 4, rx: 70, ry: 40, tone: 'lit' },
  { dx: -40, dy: -16, rx: 80, ry: 52, tone: 'lit' },
  { dx: 50, dy: -26, rx: 90, ry: 58, tone: 'lit' },
  { dx: 130, dy: -4, rx: 70, ry: 42, tone: 'lit' },
  { dx: 190, dy: 10, rx: 50, ry: 28, tone: 'lit' },
];

/** Lo que tiene todo lo que va y viene despacio: cuánto dura una pasada y para qué lado va. */
export interface Drifting {
  /** Duración de una pasada completa. */
  duration: string;
  reverse: boolean;
}

export interface CloudBank extends Drifting {
  x: number;
  y: number;
  scale: number;
}

/**
 * Nubes altas, detrás de las montañas lejanas. Solo hay del lado del volcán: del otro lado está
 * el texto y no se le pone nada detrás.
 */
export const skyClouds: readonly CloudBank[] = [
  { x: 1200, y: 54, scale: 1.1, duration: '80s', reverse: false },
  { x: 1090, y: 34, scale: 0.75, duration: '100s', reverse: true },
  { x: 1400, y: 150, scale: 0.75, duration: '70s', reverse: true },
];

/** Nubes bajas que envuelven las cumbres lejanas de la derecha (van delante de ellas). */
export const peakClouds: readonly CloudBank[] = [
  { x: 1300, y: 118, scale: 0.9, duration: '64s', reverse: false },
  { x: 1120, y: 176, scale: 0.6, duration: '84s', reverse: true },
];

/** Jirones que cruzan la falda del volcán, a media altura. */
export const flankClouds: readonly CloudBank[] = [
  { x: 1190, y: 262, scale: 0.7, duration: '58s', reverse: true },
  { x: 860, y: 318, scale: 0.5, duration: '72s', reverse: false },
];

export interface MistBand extends Drifting {
  y: number;
  height: number;
  /** De dónde a dónde va la banda, en x. Por defecto, el ancho del paisaje del Hero con sobra. */
  span?: readonly [start: number, end: number];
}

/** Bandas de niebla que tapan la base de las montañas lejanas. */
export const farMist: readonly MistBand[] = [
  { y: 250, height: 110, duration: '38s', reverse: false },
];

/** Niebla baja, al pie del volcán y detrás de la llanura. */
export const lowMist: readonly MistBand[] = [
  { y: 352, height: 90, duration: '52s', reverse: true },
];

const MIST_STEP = 210;
const MIST_SPAN = [-320, 1760] as const;

/**
 * Una banda de niebla como una fila de manchas anchas que se pisan, de alto y largo distintos:
 * se lee como una pincelada de agua y no como un rectángulo. Sobra a los costados para que el
 * vaivén nunca muestre el borde.
 */
export function mistBlobs({ y, height, span = MIST_SPAN }: MistBand) {
  const [start, end] = span;
  const count = Math.ceil((end - start) / MIST_STEP);
  return Array.from({ length: count }, (_, index) => ({
    cx: start + index * MIST_STEP,
    cy: y + height / 2 + ((index * 37) % 17) - 8,
    rx: 190 + ((index * 53) % 90),
    ry: (height / 2) * (0.75 + ((index * 29) % 7) / 20),
  }));
}
