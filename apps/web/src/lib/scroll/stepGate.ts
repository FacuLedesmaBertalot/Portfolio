import { createPushDetector } from '@/lib/scroll/pushDetector';

const cooldownMs = 80;
const sustainedMs = 300;
const strongPx = 80;

export type Verdict = 'step' | 'hold' | 'free';

export function createStepGate(): (now: number, delta: number, canStep: boolean) => Verdict {
  const isNewPush = createPushDetector();
  let steppedAt = Number.NEGATIVE_INFINITY;
  let spent = false;
  return (now, delta, canStep) => {
    if (isNewPush(now, delta)) spent = false;
    const sinceStep = now - steppedAt;
    const stillPushing = sinceStep >= sustainedMs && Math.abs(delta) >= strongPx;
    if (sinceStep < cooldownMs || (spent && !stillPushing)) return 'hold';
    if (!canStep) return 'free';
    spent = true;
    steppedAt = now;
    return 'step';
  };
}
