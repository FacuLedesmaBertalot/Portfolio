import {
  depthPose,
  groupOpacity,
  handoff,
  presencePose,
  RESTING,
  type Camera,
  type Lens,
  type Point,
  type Pose,
} from '@/lib/scene/relay/relayMath';

/** `depth`: la cámara se mueve. `fade`: movimiento reducido; los lugares solo se funden. */
export type RelayMode = 'depth' | 'fade';

export interface RelayOptics {
  mode: RelayMode;
  lens: Lens;
}

type LayerNode = HTMLElement | SVGElement;

interface RelayLayer {
  node: LayerNode;
  place: number;
  /** Distancia en reposo; `null` para lo que la cámara no aleja (`still` y `backdrop`). */
  z: number | null;
  base: boolean;
  /** Si va en un grupo que llega como un solo cuerpo (`relayGroup`). */
  grouped: boolean;
  /** La esquina de arriba a la izquierda de la capa, en reposo, sobre el escenario. */
  origin: Point;
  written: string;
}

/** Un grupo de capas que se funde entero mientras su lugar llega (`relayGroup`). */
type RelayGroup = Pick<RelayLayer, 'place' | 'written'> & { node: HTMLElement };

interface RelayPlace {
  slot: HTMLElement;
  section: HTMLElement | null;
  follows: boolean;
  /** El alto de la pista que va antes de la sección (`SceneRunway`), o 0. */
  lead: number;
}

export interface RelayScene {
  stage: { top: number; bottom: number };
  places: RelayPlace[];
  layers: RelayLayer[];
  groups: RelayGroup[];
  anchors: Point[];
  focuses: Point[];
  horizons: (Point | null)[];
}

/** Lo que se mide: capas (`data-relay`), lugares (`data-place`) y anclajes (`data-relay-anchor`). */
const LAYER = '[data-relay]';
const PLACE = '[data-place]';
const ANCHOR = '[data-relay-anchor]';
const HORIZON = '[data-relay-horizon]';
const FOCUS = '[data-relay-focus]';
const GROUP = '[data-relay-group]';
const RUNWAY = '[data-scene-runway]';

function readDepth(node: LayerNode, compact: boolean): number | null {
  const { relay, z, zCompact } = node.dataset;
  if (relay === 'still' || relay === 'backdrop') return null;
  return Number((compact ? zCompact : undefined) ?? z ?? 1);
}

/** Pasa un rectángulo medido dentro de un lugar a coordenadas del escenario, con el lugar en reposo. */
function restPoint(slot: HTMLElement, slotBox: DOMRect, point: Point): Point {
  return {
    x: point.x - slotBox.left + slot.offsetLeft,
    y: point.y - slotBox.top + slot.offsetTop,
  };
}

function measurePlace(place: RelayPlace, index: number, compact: boolean) {
  const { slot } = place;
  const slotBox = slot.getBoundingClientRect();
  const layers = Array.from(slot.querySelectorAll<LayerNode>(LAYER), (node): RelayLayer => {
    const box = (node.parentElement ?? node).getBoundingClientRect();
    return {
      node,
      place: index,
      z: readDepth(node, compact),
      base: node.dataset.relay === 'backdrop',
      grouped: node.closest(GROUP) !== null,
      origin: restPoint(slot, slotBox, { x: box.left, y: box.top }),
      written: '',
    };
  });
  const pointOf = (selector: string) => {
    const box = slot.querySelector(selector)?.getBoundingClientRect();
    return box
      ? restPoint(slot, slotBox, { x: box.left + box.width / 2, y: box.top + box.height / 2 })
      : null;
  };
  const groups = Array.from(slot.querySelectorAll<HTMLElement>(GROUP), (node): RelayGroup => ({
    node,
    place: index,
    written: '-',
  }));
  return {
    layers,
    groups,
    anchor: pointOf(ANCHOR),
    focus: pointOf(FOCUS),
    horizon: pointOf(HORIZON),
  };
}

/**
 * Mide el escenario: dónde está cada capa en reposo y dónde se apoya cada lugar. Se llama al
 * montar, cuando cambia el tamaño del escenario o de una sección y cuando llega una escena; nunca
 * por cuadro.
 */
export function measureRelay(stage: HTMLElement, compact: boolean, reversed: boolean): RelayScene {
  const slots = Array.from(stage.querySelectorAll<HTMLElement>(PLACE));
  const places = slots.map((slot) => {
    const section = document.getElementById(slot.dataset.section ?? '');
    const runway = section?.previousElementSibling;
    return {
      slot,
      section,
      follows: slot.dataset.follow === 'section',
      lead: runway instanceof HTMLElement && runway.matches(RUNWAY) ? runway.offsetHeight : 0,
    };
  });
  // Primero las escrituras (el alto de los marcos que siguen a su sección: nunca menos que la
  // pantalla), después las lecturas.
  const fill = stage.clientHeight;
  places.forEach((place, index) => {
    const height = Math.max(fill, place.section?.offsetHeight ?? 0);
    if (place.follows) place.slot.style.height = `${String(height)}px`;
    place.slot.style.zIndex = reversed ? String(places.length - index) : '';
  });

  const box = stage.getBoundingClientRect();
  const center = { x: box.width / 2, y: box.height / 2 };
  const measured = places.map((place, index) => measurePlace(place, index, compact));
  return {
    stage: { top: box.top, bottom: box.bottom },
    places,
    layers: measured.flatMap(({ layers }) => layers),
    groups: measured.flatMap(({ groups }) => groups),
    anchors: measured.map(({ anchor }) => anchor ?? center),
    focuses: measured.map(({ focus, anchor }) => focus ?? anchor ?? center),
    horizons: measured.map(({ horizon }) => horizon),
  };
}

function poseOf(layer: RelayLayer, camera: Camera, { mode, lens }: RelayOptics): Pose {
  if (mode === 'fade' || layer.z === null) return presencePose(layer, camera, lens);
  return depthPose({ z: layer.z, place: layer.place, grouped: layer.grouped }, camera, lens);
}

/** Escribe una pose: `transform` (escala desde la esquina de la capa) y `opacity`, nada más. */
function write(layer: RelayLayer, pose: Pose) {
  const shrink = 1 - pose.scale;
  const x = pose.x - layer.origin.x * shrink;
  const y = pose.y - layer.origin.y * shrink;
  const moved = pose.scale !== 1 || Math.abs(x) > 0.05 || Math.abs(y) > 0.05;
  const transform = moved
    ? `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${pose.scale.toFixed(4)})`
    : '';
  const opacity = pose.opacity >= RESTING.opacity ? '' : pose.opacity.toFixed(3);
  const written = `${transform}|${opacity}`;
  if (written === layer.written) return;
  layer.written = written;
  const { style } = layer.node;
  style.transform = transform;
  style.opacity = opacity;
  // Una capa invisible no se pinta ni se compone.
  style.visibility = pose.opacity > 0 ? '' : 'hidden';
}

/** La opacidad de cada grupo: solo con la cámara en movimiento (con `fade`, cada capa se funde sola). */
function writeGroups(scene: RelayScene, camera: Camera, { mode, lens }: RelayOptics) {
  for (const group of scene.groups) {
    const opacity = mode === 'depth' ? groupOpacity(group.place, camera, lens) : 1;
    const written = opacity >= 1 ? '' : opacity.toFixed(3);
    if (written === group.written) continue;
    group.written = written;
    group.node.style.opacity = written;
    group.node.style.visibility = opacity > 0 ? '' : 'hidden';
  }
}

/** Un cuadro: lee dónde están las secciones, ubica la cámara y escribe cada capa. */
export function applyRelay(scene: RelayScene, optics: RelayOptics) {
  const boxes = scene.places.map(({ section }) => section?.getBoundingClientRect() ?? null);
  const at = boxes
    .slice(1)
    .reduce(
      (sum, box, index) =>
        sum + (box ? handoff(box.top, scene.stage, scene.places[index + 1].lead) : 0),
      0,
    );

  scene.places.forEach(({ slot, follows }, index) => {
    const box = boxes[index];
    if (!follows || !box) return;
    const lag = Math.max(0, box.bottom - scene.stage.bottom);
    slot.style.transform = lag > 0 ? `translate3d(0, ${lag.toFixed(1)}px, 0)` : '';
  });

  const { anchors, focuses, horizons } = scene;
  const camera = { at, anchors, focuses, horizons };
  for (const layer of scene.layers) write(layer, poseOf(layer, camera, optics));
  writeGroups(scene, camera, optics);
}

/** Prepara las capas para el compositor (una vez por medición) y las limpia al desmontar. */
export function primeRelay(scene: RelayScene, mode: RelayMode) {
  for (const layer of scene.layers) {
    const moves = mode === 'depth' && layer.z !== null;
    layer.node.style.transformOrigin = moves ? '0 0' : '';
    layer.node.style.willChange = moves ? 'transform, opacity' : 'opacity';
  }
}

export function resetRelay(scene: RelayScene) {
  for (const layer of scene.layers) {
    const { style } = layer.node;
    style.transform =
      style.opacity =
      style.visibility =
      style.willChange =
      style.transformOrigin =
        '';
  }
  for (const { node } of scene.groups) {
    node.style.opacity = node.style.visibility = '';
  }
  for (const { slot } of scene.places) {
    slot.style.transform = slot.style.height = slot.style.zIndex = '';
  }
}
