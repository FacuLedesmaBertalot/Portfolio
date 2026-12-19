const MIN_DISTANCE = 50;
const MIN_VELOCITY = 0.11;
const DRAG_START = 8;

export function isDrag(distance: number): boolean {
  return Math.abs(distance) > DRAG_START;
}

export function swipeStep(distance: number, elapsed: number): -1 | 0 | 1 {
  const flick = isDrag(distance) && Math.abs(distance) / Math.max(elapsed, 1) > MIN_VELOCITY;
  if (Math.abs(distance) < MIN_DISTANCE && !flick) return 0;
  return distance > 0 ? -1 : 1;
}
