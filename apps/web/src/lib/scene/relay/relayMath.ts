import type { CameraMove } from '@/data/scene/places';

export interface Point {
  x: number;
  y: number;
}

/** Dónde queda una capa: escala y corrimiento sobre el escenario (`p' = scale · p + (x, y)`). */
export interface Pose extends Point {
  scale: number;
  opacity: number;
}

/**
 * La óptica de la cámara. Cada capa tiene una distancia `z` en reposo (1 es el plano de la escena;
 * menos, más cerca; más, más lejos). El lugar que se deja se aleja `gap` en todo el tramo; el que
 * llega recorre `approach`, menos: así entra durante la segunda mitad del tramo y no de golpe al
 * final. En reposo, el lugar siguiente queda detrás de la cámara (`pull-back`) o lejos, delante
 * (`fly-in`).
 */
export interface Lens {
  direction: 1 | -1;
  gap: number;
  approach: number;
  /** Más cerca que esto, la capa está detrás de la cámara. */
  near: number;
  /** Escala en la que una capa que llega empieza a verse y escala en la que ya es opaca. */
  enter: readonly [number, number];
  /** Lo mismo para un grupo que llega entero (`relayGroup`): más corto, para que no se vea translúcido. */
  arrive: readonly [number, number];
  /** Distancia en la que la niebla empieza a tapar una capa que se aleja y distancia en la que ya no se ve. */
  fog: readonly [number, number];
}

const LENS = {
  gap: 2.2,
  approach: 0.9,
  near: 0.05,
  enter: [1.9, 1.3],
  arrive: [1.8, 1.55],
  fog: [3.5, 7],
} as const;

export function lensFor(move: CameraMove): Lens {
  switch (move) {
    case 'pull-back':
      return { ...LENS, direction: 1 };
    case 'fly-in':
      return { ...LENS, direction: -1 };
  }
}

export const RESTING: Pose = { scale: 1, x: 0, y: 0, opacity: 1 };
const HIDDEN: Pose = { scale: 1, x: 0, y: 0, opacity: 0 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** 0 en el primer borde, 1 en el segundo, con una curva suave entre medio (sirve en los dos sentidos). */
function ramp([from, to]: readonly [number, number], value: number): number {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

/**
 * Cuánto del relevo hacia una sección ya pasó: 0 con el borde de arriba de su pista (`lead`
 * píxeles antes de la sección) todavía en el borde de abajo de la pantalla, 1 cuando la sección
 * llega debajo de la navbar.
 */
export function handoff(top: number, stage: { top: number; bottom: number }, lead: number): number {
  return clamp01((stage.bottom + lead - top) / (stage.bottom - stage.top + lead));
}

/** La cámara: por qué lugar va (0, el primero; 0,5, a mitad de camino al segundo) y sus puntos. */
export interface Camera {
  at: number;
  /** Por lugar, el punto del escenario donde se apoya (ver `relayAnchor`). */
  anchors: readonly Point[];
  /** Por lugar, el punto que la cámara mira mientras llega (ver `relayFocus`). */
  focuses: readonly Point[];
  /** Por lugar, dónde se posa el anterior al achicarse (ver `relayHorizon`). */
  horizons: readonly (Point | null)[];
}

export interface DepthLayer {
  z: number;
  place: number;
  /** Va en un grupo (`relayGroup`): mientras su lugar llega se funde el grupo, no la capa. */
  grouped?: boolean;
}

export interface PresenceLayer {
  place: number;
  /** El fondo liso del lugar (`relayBackdrop`). */
  base: boolean;
}

/**
 * Lo que la cámara no aleja (cielo, grano, suelo): aparece y se va sin moverse. El fondo de un
 * lugar que queda debajo del otro (al alejarse, el que se deja; al avanzar, el que llega) se
 * queda entero: lo tapa el de arriba mientras se funde.
 */
export function presencePose({ place, base }: PresenceLayer, camera: Camera, lens: Lens): Pose {
  const offset = camera.at - place;
  if (Math.abs(offset) >= 1) return HIDDEN;
  const below = base && offset * lens.direction > 0;
  return below ? RESTING : { ...RESTING, opacity: 1 - Math.abs(offset) };
}

/**
 * El corrimiento de una capa de un lugar que la cámara ya dejó. En cada tramo, todo lo que quedó
 * atrás se achica alrededor del anclaje del lugar que se deja, y ese anclaje viaja hasta el
 * horizonte del siguiente: así el que se aleja termina chico en el horizonte del que llega, y los
 * anteriores lo acompañan. El viaje arranca suave (primero se aleja, después se corre), para que
 * el lugar no pase por detrás del texto de su sección mientras todavía se lee.
 */
function travel({ z, place }: DepthLayer, camera: Camera, lens: Lens): Point {
  const scaleAt = (at: number) => z / (z + lens.direction * lens.gap * (at - place));
  let x = 0;
  let y = 0;
  for (let stop = place; stop < camera.at; stop += 1) {
    const from = camera.anchors[stop];
    const to = camera.horizons.at(stop + 1) ?? from;
    const step = Math.min(1, camera.at - stop);
    const ratio = scaleAt(stop + step) / scaleAt(stop);
    const slide = ramp([0, 1], step);
    x = from.x + (to.x - from.x) * slide + (x - from.x) * ratio;
    y = from.y + (to.y - from.y) * slide + (y - from.y) * ratio;
  }
  return { x, y };
}

/** Dónde queda una capa con profundidad: proyección en perspectiva según la distancia a la cámara. */
export function depthPose(layer: DepthLayer, camera: Camera, lens: Lens): Pose {
  const offset = camera.at - layer.place;
  const span = offset < 0 ? lens.approach : lens.gap;
  const reach = layer.z + lens.direction * span * offset;
  if (offset <= -1 || reach <= lens.near) return HIDDEN;

  const scale = layer.z / reach;
  const enter = offset < 0 && layer.grouped === true ? 1 : ramp(lens.enter, scale);
  const opacity = enter * (1 - ramp(lens.fog, reach));
  if (opacity < 0.004) return HIDDEN;
  if (offset >= 0) return { scale, opacity, ...travel(layer, camera, lens) };

  // Todavía no llegó: crece (o se achica) alrededor del punto que la cámara mira.
  const focus = camera.focuses[layer.place];
  return { scale, opacity, x: focus.x * (1 - scale), y: focus.y * (1 - scale) };
}

/**
 * Cuánto se ve un grupo de capas (`relayGroup`) mientras su lugar llega: lo mismo que una capa en
 * el plano de la escena (z 1). Fuera de la llegada, entero: lo demás lo resuelve cada capa.
 */
export function groupOpacity(place: number, camera: Camera, lens: Lens): number {
  const offset = camera.at - place;
  if (offset >= 0) return 1;
  const reach = 1 + lens.direction * lens.approach * offset;
  if (offset <= -1 || reach <= lens.near) return 0;
  return ramp(lens.arrive, 1 / reach);
}
