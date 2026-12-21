import type { CameraMove } from '@/data/scene/places';

export interface Point {
  x: number;
  y: number;
}

export interface Pose extends Point {
  scale: number;
  opacity: number;
}

export interface Lens {
  direction: 1 | -1;
  gap: number;
  approach: number;
  near: number;
  enter: readonly [number, number];
  arrive: readonly [number, number];
  cover: readonly [number, number];
  fog: readonly [number, number];
  clearing: number;
}

const LENS = {
  gap: 2.2,
  approach: 0.9,
  near: 0.05,
  enter: [1.9, 1.3],
  arrive: [1.8, 1.55],
  cover: [0.12, 0.62],
  fog: [3.5, 7],
  clearing: 1.3,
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
export const HIDDEN: Pose = { scale: 1, x: 0, y: 0, opacity: 0 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function ramp([from, to]: readonly [number, number], value: number): number {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

export function handoff(top: number, stage: { top: number; bottom: number }, lead: number): number {
  return clamp01((stage.bottom + lead - top) / (stage.bottom - stage.top + lead));
}

export interface Camera {
  at: number;
  anchors: readonly Point[];
  focuses: readonly Point[];
  horizons: readonly (Point | null)[];
}

export interface DepthLayer {
  z: number;
  place: number;
  grouped?: boolean;
}

export interface PresenceLayer {
  place: number;
  base: boolean;
  covers?: boolean;
}

export function coveredBefore(at: number, covers: readonly boolean[], lens: Lens): number {
  return covers.findLastIndex((covering, place) => covering && at >= place - 1 + lens.cover[1]);
}

export function presencePose(layer: PresenceLayer, camera: Camera, lens: Lens): Pose {
  const { place, base, covers = false } = layer;
  const offset = camera.at - place;
  if (Math.abs(offset) >= 1) return HIDDEN;
  if (covers && offset < 0) return { ...RESTING, opacity: ramp(lens.cover, 1 + offset) };
  const below = base && offset * lens.direction > 0;
  return below ? RESTING : { ...RESTING, opacity: 1 - Math.abs(offset) };
}

function fogAt(offset: number, { fog, clearing }: Lens): readonly [number, number] {
  const shift = Math.max(0, offset - 1) * clearing;
  return [fog[0] + shift, fog[1] + shift];
}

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

export function depthPose(layer: DepthLayer, camera: Camera, lens: Lens): Pose {
  const offset = camera.at - layer.place;
  const span = offset < 0 ? lens.approach : lens.gap;
  const reach = layer.z + lens.direction * span * offset;
  if (offset <= -1 || reach <= lens.near) return HIDDEN;

  const scale = layer.z / reach;
  const enter = offset < 0 && layer.grouped === true ? 1 : ramp(lens.enter, scale);
  const opacity = enter * (1 - ramp(fogAt(offset, lens), reach));
  if (opacity < 0.004) return HIDDEN;
  if (offset >= 0) return { scale, opacity, ...travel(layer, camera, lens) };

  const focus = camera.focuses[layer.place];
  return { scale, opacity, x: focus.x * (1 - scale), y: focus.y * (1 - scale) };
}

export function groupOpacity(place: number, camera: Camera, lens: Lens): number {
  const offset = camera.at - place;
  if (offset >= 0) return 1;
  const reach = 1 + lens.direction * lens.approach * offset;
  if (offset <= -1 || reach <= lens.near) return 0;
  return ramp(lens.arrive, 1 / reach);
}
