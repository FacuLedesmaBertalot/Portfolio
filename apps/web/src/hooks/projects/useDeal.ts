import { useCallback, useEffect, useState, type RefObject } from 'react';
import { useHasEntered } from '@/hooks/motion/useHasEntered';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import type { DealPhase } from '@/lib/projects/deckSlot';

const DEAL_TIME = 850;
const PEEK = 0.15;

export function useDeal(ref: RefObject<Element | null>) {
  const entered = useHasEntered(ref, PEEK);
  const reduced = usePrefersReducedMotion();
  const [done, setDone] = useState(false);
  const finish = useCallback(() => {
    setDone(true);
  }, []);

  useEffect(() => {
    if (!entered) return;
    const timer = setTimeout(finish, DEAL_TIME);
    return () => {
      clearTimeout(timer);
    };
  }, [entered, finish]);

  let phase: DealPhase = entered ? 'dealing' : 'waiting';
  if (done || reduced) phase = 'dealt';

  return { phase, finish };
}
