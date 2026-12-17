export const stepPx = 100;
export const stageTopPx = 80;

const slackPx = 4;

export function cardsShown(scrolled: number, total: number): number {
  return Math.min(Math.max(Math.round(scrolled / stepPx) + 1, 1), total);
}

export function nextStop(scrolled: number, delta: number, total: number): number | null {
  const last = (total - 1) * stepPx;
  const down = delta > 0;
  if (scrolled < -slackPx) return down && scrolled + delta >= 0 ? 0 : null;
  if (scrolled > last + slackPx) return !down && scrolled + delta <= last ? last : null;
  const card = Math.round(scrolled / stepPx) + (down ? 1 : -1);
  return card >= 0 && card < total ? card * stepPx : null;
}
