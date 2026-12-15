import { blob, points, ridge, roughen, SCENE, type Point } from '@/lib/scene/sceneGeometry';
import { blooms, grass, streaks } from '@/lib/scene/sceneStrokes';

// El primer plano: una llanura de pasto seco, un camino y unas pocas piedras oscuras. Es lo más
// cálido y lo más contrastado del paisaje: la perspectiva atmosférica va de acá hacia el fondo.

const PLAIN_TOP = 384;

/** La llanura, casi plana, delante de la base del volcán. */
export const plain = ridge(
  roughen(
    points(`0,398 160,390 320,396 480,388 640,394 800,386 960,392 1120,384 1280,390 1440,382`),
    { depth: 3, amplitude: 5, seed: 97 },
  ),
);

/** El camino: una huella clara que cruza la llanura hacia el volcán. */
export const road = 'M-40 476 C160 450 380 428 560 414 S820 396 930 391';

// Pasto en dos tonos: briznas oscuras y algunas claras, como el brillo del sol en las puntas.
const grassBox = { x: -40, y: PLAIN_TOP + 8, width: SCENE.width + 80, height: 84 };
export const grassDark = grass(grassBox, { count: 3200, seed: 101 });
export const grassLight = grass(grassBox, { count: 1200, seed: 103 });
export const plainStreaks = streaks(grassBox, { count: 90, seed: 104 });

// Manchas en la llanura: pasto más seco (claro) y más tupido (oscuro), como en una aguada.
const plainBox = { x: -40, y: PLAIN_TOP + 10, width: SCENE.width + 80, height: 70 };
export const plainDark = blooms(plainBox, { count: 12, seed: 105, size: [60, 140] });
export const plainLight = blooms(plainBox, { count: 8, seed: 106, size: [50, 120] });

interface Boulder {
  center: Point;
  radius: Point;
  seed: number;
}

/** Piedras oscuras y redondeadas, casi todas del lado del volcán. */
const boulders: readonly Boulder[] = [
  { center: [1232, 440], radius: [58, 26], seed: 107 },
  { center: [1318, 452], radius: [34, 16], seed: 109 },
  { center: [1166, 454], radius: [24, 11], seed: 113 },
  { center: [1404, 432], radius: [40, 19], seed: 127 },
  { center: [760, 440], radius: [30, 13], seed: 131 },
  { center: [700, 450], radius: [15, 7], seed: 137 },
  { center: [214, 446], radius: [40, 17], seed: 139 },
  { center: [150, 455], radius: [20, 9], seed: 149 },
  { center: [432, 428], radius: [13, 6], seed: 151 },
];

/**
 * Cada piedra: la sombra que proyecta en el pasto, el cuerpo, la mitad de abajo a la derecha en
 * sombra y la cara de arriba, que recibe la luz.
 */
export const stones = boulders.map(({ center: [x, y], radius: [rx, ry], seed }) => ({
  key: seed,
  cast: blob([x + rx * 0.3, y + ry * 0.75], [rx * 1.2, ry * 0.42], { seed: seed + 3 }),
  body: blob([x, y], [rx, ry], { seed, flat: 0.45, wobble: 0.32 }),
  shade: blob([x + rx * 0.22, y + ry * 0.28], [rx * 0.78, ry * 0.62], {
    seed: seed + 2,
    flat: 0.5,
  }),
  light: blob([x - rx * 0.22, y - ry * 0.4], [rx * 0.6, ry * 0.42], {
    seed: seed + 1,
    wobble: 0.5,
  }),
}));

/**
 * El borde de la hoja: abajo la acuarela se termina en el papel, con un borde irregular del
 * color del lienzo. Así el Hero se funde con la sección siguiente.
 */
export const paperEdge = ridge(
  roughen(points(`0,464 240,458 480,466 720,460 960,467 1200,459 1440,465`), {
    depth: 4,
    amplitude: 7,
    seed: 157,
  }),
);
