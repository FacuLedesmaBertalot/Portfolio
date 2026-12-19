export type DealPhase = 'waiting' | 'dealing' | 'dealt';

export const VISIBLE_SIDE = 2;

const DEAL_DELAYS = [0, 90, 170, 240, 300];

export interface DeckSlot {
  visible: boolean;
  vars: Record<`--${string}`, string>;
}

export function deckSlot(offset: number, phase: DealPhase): DeckSlot {
  const clamped = Math.max(-VISIBLE_SIDE, Math.min(VISIBLE_SIDE, offset));
  const position = phase === 'waiting' ? -VISIBLE_SIDE : clamped;
  const distance = Math.abs(position);
  const delay = phase === 'dealing' ? (DEAL_DELAYS[clamped + VISIBLE_SIDE] ?? 0) : 0;
  return {
    visible: Math.abs(offset) <= VISIBLE_SIDE,
    vars: {
      '--slot-x': `${String(position * 48)}%`,
      '--slot-scale': String(1 - distance * 0.1),
      '--slot-z': String(10 - Math.abs(clamped)),
      '--slot-delay': `${String(delay)}ms`,
      '--slot-duration': phase === 'dealing' ? '500ms' : '350ms',
    },
  };
}
