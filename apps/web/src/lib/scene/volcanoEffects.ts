// La lava, el humo y las brasas del cráter. El centro del cráter es `CRATER` (mountainScene).

/** Vetas de lava que bajan por la falda; cada una vacila a su ritmo. */
export const lavaVeins = [
  { path: 'M996 151 C988 182 1004 206 994 236 S1006 280 1012 312', delay: '0s', duration: '2.6s' },
  {
    path: 'M1010 149 C1026 176 1020 198 1034 222 S1046 258 1058 280',
    delay: '0.9s',
    duration: '3.1s',
  },
  { path: 'M984 150 C974 168 982 186 968 206', delay: '1.7s', duration: '2.2s' },
] as const;

/**
 * Humo: parte del cráter, sube inclinado por el viento, se ensancha y se disipa. Nueve bocanadas
 * de tamaños distintos, desfasadas para que siempre haya alguna a medio camino.
 */
export const smokePuffs = [
  { dx: 90, delay: '0s', duration: '11s', rx: 34 },
  { dx: 150, delay: '1.2s', duration: '13s', rx: 46 },
  { dx: 60, delay: '2.5s', duration: '10s', rx: 30 },
  { dx: 210, delay: '3.8s', duration: '14s', rx: 52 },
  { dx: 110, delay: '5.1s', duration: '12s', rx: 38 },
  { dx: 30, delay: '6.4s', duration: '10s', rx: 28 },
  { dx: 180, delay: '7.7s', duration: '13s', rx: 44 },
  { dx: 130, delay: '9s', duration: '11s', rx: 36 },
  { dx: 240, delay: '10.3s', duration: '15s', rx: 56 },
] as const;

/** Brasas: puntos que se desprenden del cráter y suben antes de apagarse. */
export const embers = [
  { x: 985, r: 2, dx: -26, rise: -130, delay: '0s', duration: '5.5s' },
  { x: 1001, r: 1.6, dx: 20, rise: -170, delay: '1.1s', duration: '6.8s' },
  { x: 993, r: 2.4, dx: 44, rise: -110, delay: '2.3s', duration: '5s' },
  { x: 1009, r: 1.8, dx: -12, rise: -190, delay: '3.4s', duration: '7.4s' },
  { x: 979, r: 1.5, dx: -48, rise: -150, delay: '4.2s', duration: '6.2s' },
  { x: 1015, r: 2.1, dx: 36, rise: -140, delay: '5.6s', duration: '5.8s' },
] as const;
