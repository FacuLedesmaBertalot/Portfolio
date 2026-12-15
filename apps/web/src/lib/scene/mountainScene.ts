import { closed, points, ridge, roughen, type Point } from '@/lib/scene/sceneGeometry';
import { blooms, gullies, hatch, shards } from '@/lib/scene/sceneStrokes';

// Cada forma lleva su propia semilla: el dibujo es siempre el mismo y se puede retocar una capa
// sin que se muevan las otras. Los números son unidades del `viewBox` (1440 × 480). La luz viene
// de arriba a la izquierda: las caras que miran a la derecha quedan en sombra.
const crag = (text: string, amplitude: number, seed: number) =>
  roughen(points(text), { depth: 3, amplitude, seed });

/** Lo más lejano: una cadena casi borrada por la bruma, sin detalle. */
export const hazeRange = ridge(
  crag(
    `0,236 70,214 140,228 210,190 290,222 360,206 430,236 520,222 600,248 680,230 760,254 840,236
     920,250 1000,226 1080,240 1160,196 1240,218 1320,184 1400,214 1440,202`,
    14,
    7,
  ),
);

// Las dos moles lejanas que flanquean el volcán. La de la izquierda queda detrás del texto en
// pantallas anchas: es la más pálida y no lleva trazos.
const farLine = crag(
  `0,268 40,240 80,252 130,196 170,210 210,166 240,178 280,146 320,184 360,172 410,222 460,244
   520,272 600,292 680,300 760,296 820,284 880,262 930,240 990,246 1060,196 1110,160 1150,170
   1190,108 1230,130 1270,84 1310,116 1350,98 1400,148 1440,136`,
  16,
  11,
);
export const farRange = ridge(farLine);
// Manchas frías sobre la mole derecha: la aguada se junta en algunas partes y en otras no. La
// izquierda queda lisa, porque está detrás del texto.
export const farBlooms = blooms(
  { x: 1060, y: 90, width: 420, height: 200 },
  { count: 8, seed: 13, size: [40, 100] },
);

/** Lomas del medio: el borde lejano de la llanura, que sube hacia la izquierda. */
const midLine = crag(
  `0,322 60,310 120,322 190,296 260,316 330,310 400,334 470,330 540,352 620,362 700,378 780,388
   860,400 1440,406`,
  10,
  23,
);
export const midRange = ridge(midLine);
// Solo del lado del volcán: del otro lado, en pantallas anchas, las lomas quedan detrás del texto.
export const midHatch = hatch(
  { x: 460, y: 296, width: 440, height: 110 },
  { count: 40, seed: 29, lean: -0.55, length: [6, 14] },
);

// El volcán se arma por partes para reutilizar la falda derecha en la cara en sombra. Sube en
// escalones (contrafuertes), como una mole de roca y no como un cono liso.
const leftFlank = crag(
  `520,480 560,462 600,466 640,436 676,440 704,404 740,398 772,356 806,350 832,300 858,292
   884,246 904,250 926,206 948,190 962,160 976,142`,
  7,
  31,
);
const rim: Point[] = [
  [984, 150],
  [996, 138],
  [1010, 152],
];
const rightFlank = crag(
  `1022,134 1034,154 1046,170 1062,200 1084,206 1104,240 1130,246 1150,280 1184,286 1210,322
   1250,330 1280,368 1330,378 1370,414 1440,428 1520,432`,
  7,
  47,
);
const outline = [...leftFlank, ...rim, ...rightFlank];

/** El volcán: faldas con filo de roca y un cráter roto, cuyo centro es `CRATER`. */
export const volcano = ridge(outline);
export const CRATER = { x: 997, y: 143 } as const;

// La cara que no da a la luz: del cráter hacia abajo por una arista, hasta la falda derecha.
const shadeRidge = crag(
  `1004,150 1016,192 1008,236 1036,280 1030,334 1068,384 1062,436 1094,480`,
  6,
  59,
);
export const shadowFace = closed([...shadeRidge, [1520, 480], ...[...rightFlank].reverse()]);

/** Una canaleta en sombra: una cuña angosta que baja desde una muesca de la cresta. */
function couloir(top: Point, foot: Point, seed: number): string {
  const [x, y] = top;
  const [fx, fy] = foot;
  const half = (fy - y) * 0.09;
  const left = roughen([top, [fx - half, fy]], { depth: 3, amplitude: 10, seed });
  const right = roughen([[fx + half, fy], top], { depth: 3, amplitude: 8, seed: seed + 1 });
  return closed([[x, y], ...left, ...right]);
}

/** Canaletas sobre la cara iluminada: desde las muescas de los contrafuertes hacia abajo. */
export const couloirs = [
  couloir([884, 246], [912, 400], 61),
  couloir([832, 300], [846, 430], 63),
  couloir([948, 190], [968, 320], 65),
  couloir([772, 356], [790, 460], 67),
  couloir([1104, 240], [1124, 360], 69),
  couloir([1210, 322], [1226, 430], 71),
].join('');

/** Sombreado a lápiz: siguiendo la pendiente, tenue en la luz y más denso en la sombra. */
export const rockHatch = hatch(
  { x: 560, y: 140, width: 460, height: 340 },
  { count: 70, seed: 73, lean: -0.6, length: [6, 16] },
);
export const shadeHatch = hatch(
  { x: 1000, y: 130, width: 460, height: 350 },
  { count: 150, seed: 83, lean: 0.5, length: [8, 22] },
);
/** Grietas que bajan desde toda la cresta del volcán. */
export const rockGullies = gullies(outline, { seed: 89, every: 3, length: [20, 70], lean: -0.2 });

// La textura de la roca: lascas oscuras bajo las salientes y manchas de agua, frías arriba y
// tibias abajo, que rompen la aguada plana.
const rockBox = { x: 540, y: 140, width: 960, height: 300 };
export const rockShards = shards(rockBox, { count: 600, seed: 91, size: [4, 18] });
export const rockShade = blooms(rockBox, { count: 14, seed: 93, size: [30, 70] });
export const rockWarmth = blooms(
  { x: 560, y: 300, width: 900, height: 120 },
  { count: 9, seed: 95, size: [40, 90] },
);

/**
 * Profundidad de cada capa para los dos parallax. `depth`: cuántos píxeles se corre con el
 * cursor (más cerca, más). `speed`: qué fracción del scroll se queda atrás (lo lejano se queda
 * más y se hunde detrás de lo cercano). El pasto va con la página (0): lleva el borde de la hoja,
 * que tiene que quedar siempre al pie del Hero.
 */
export const LAYERS = {
  murkHigh: { depth: 1, speed: 0.5 },
  murkLow: { depth: 2, speed: 0.46 },
  sky: { depth: 3, speed: 0.42 },
  far: { depth: 6, speed: 0.36 },
  mistFar: { depth: 8, speed: 0.3 },
  mid: { depth: 10, speed: 0.24 },
  volcano: { depth: 16, speed: 0.14 },
  ground: { depth: 24, speed: 0 },
} as const;
