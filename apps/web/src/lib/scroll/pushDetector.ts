const quietMs = 70;
const riseFactor = 1.4;
const risePx = 4;

export function createPushDetector(): (now: number, delta: number) => boolean {
  let previous = { time: Number.NEGATIVE_INFINITY, delta: 0 };
  let decaying = false;
  return (now, delta) => {
    const size = Math.abs(delta);
    const before = Math.abs(previous.delta);
    const paused = now - previous.time > quietMs;
    const turned = Math.sign(delta) !== Math.sign(previous.delta);
    const again = decaying && size > before * riseFactor + risePx;
    const isNew = paused || turned || again;
    decaying = !isNew && (decaying || size < before);
    previous = { time: now, delta };
    return isNew;
  };
}
