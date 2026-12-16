import { paths, shape } from '@/lib/scene/baradDur/model';
import { closed, polyline, type Point } from '@/lib/scene/sceneGeometry';

// La silueta de la aguja, con las proporciones de la miniatura (unidades del modelo, ver `MODEL_FIT`): la
// corona erizada de aletas y púas, el fuste alto y angosto con su anillo de púas, y el cuerpo
// que se ensancha hacia abajo con pináculos a distintas alturas. Sigue detrás de las rocas y de
// la fortaleza hasta y 960.

/** El filo de arriba de la corona, de izquierda a derecha: la cúpula con sus púas. */
const CROWN_TOP: readonly Point[] = [
  [301, 190],
  [310, 184],
  [322, 184],
  [333, 179],
  [341, 171],
  [347, 157],
  [353, 172],
  [362, 166],
  [371, 173],
  [379, 161],
  [386, 176],
  [398, 182],
  [412, 183],
  [422, 189],
];

/** El costado derecho, de arriba abajo: la corona en embudo, el fuste, el anillo y los pináculos. */
const RIGHT_SIDE: readonly Point[] = [
  [424, 204],
  [420, 232],
  [415, 262],
  [410, 284],
  [404, 298],
  [402, 330],
  [404, 352],
  [409, 358],
  [412, 378],
  [416, 391],
  [409, 399],
  [409, 436],
  [415, 438],
  [417, 452],
  [421, 444],
  [424, 462],
  [422, 474],
  [424, 490],
  [429, 484],
  [427, 500],
  [425, 520],
  [431, 524],
  [432, 538],
  [428, 546],
  [429, 566],
  [435, 558],
  [432, 578],
  [430, 600],
  [432, 620],
  [438, 610],
  [435, 632],
  [434, 652],
  [440, 704],
  [445, 748],
  [451, 756],
  [455, 738],
  [460, 764],
  [452, 772],
  [449, 820],
  [452, 960],
];

/** El costado izquierdo, de abajo arriba. */
const LEFT_SIDE: readonly Point[] = [
  [262, 960],
  [262, 860],
  [266, 790],
  [272, 730],
  [279, 668],
  [281, 642],
  [275, 632],
  [280, 624],
  [282, 610],
  [278, 602],
  [279, 586],
  [284, 580],
  [284, 566],
  [278, 552],
  [284, 548],
  [285, 520],
  [279, 510],
  [285, 504],
  [285, 482],
  [281, 476],
  [277, 452],
  [284, 460],
  [291, 448],
  [293, 434],
  [298, 444],
  [305, 438],
  [305, 400],
  [299, 391],
  [302, 378],
  [306, 360],
  [311, 354],
  [313, 330],
  [313, 300],
  [314, 298],
  [309, 284],
  [304, 262],
  [300, 232],
  [299, 204],
];

/**
 * Las aletas de la corona: hojas de piedra que salen a los costados, con la punta hacia arriba y
 * afuera, y otras que cuelgan más abajo, como en la miniatura.
 */
const LEFT_BLADES: readonly (readonly Point[])[] = [
  [
    [306, 196],
    [296, 184],
    [283, 163],
    [289, 186],
    [292, 204],
    [300, 222],
    [306, 214],
  ],
  [
    [306, 240],
    [296, 232],
    [290, 222],
    [292, 246],
    [298, 270],
    [306, 294],
    [311, 280],
    [309, 258],
  ],
  [
    [314, 262],
    [306, 306],
    [318, 284],
  ],
];
const mirror = (blade: readonly Point[]) => blade.map(([x, y]): Point => [724 - x, y + 2]);

export const crownBlades = paths(
  [...LEFT_BLADES, ...LEFT_BLADES.map(mirror)].map((blade, index) =>
    shape(blade, 431 + index, 0.8),
  ),
);

/** El filo con luz de cada aleta: el borde de afuera de las de la izquierda. */
export const bladeLights = LEFT_BLADES.map((blade) => polyline(blade.slice(1, 5))).join('');

/** La aguja entera en un `path`: el cuerpo, las rocas y los detalles se recortan a ella. */
export const spire = paths([shape([...CROWN_TOP, ...RIGHT_SIDE, ...LEFT_SIDE], 401, 1)]);

/**
 * La cara en sombra: lo que queda a la derecha del eje, que corre apenas a la derecha del centro
 * (la luz viene de arriba a la izquierda). Se pinta recortada a la aguja.
 */
export const spireShade = closed([
  [384, 150],
  [470, 150],
  [470, 980],
  [404, 980],
  [396, 640],
  [388, 400],
  [384, 300],
]);

/** El filo con luz: el costado izquierdo de la corona y del fuste. */
export const spireLight = closed([
  [280, 150],
  [312, 150],
  [312, 300],
  [318, 360],
  [312, 440],
  [296, 480],
  [292, 600],
  [286, 760],
  [280, 980],
  [240, 980],
]);
