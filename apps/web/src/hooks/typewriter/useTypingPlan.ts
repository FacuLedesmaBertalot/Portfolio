import { useEffect, useMemo, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import type { TypingFrame, TypingPlan } from '@/lib/typewriter/typing';

interface TypingPlanOptions {
  delay?: number;
  enabled?: boolean;
  paused?: boolean;
}

const EMPTY: TypingFrame = { text: '', cursor: 0, wait: 0, hold: false };

export function useTypingPlan(
  plan: TypingPlan,
  { delay = 0, enabled = true, paused = false }: Readonly<TypingPlanOptions>,
) {
  const reduced = usePrefersReducedMotion();
  const frames = useMemo(() => [...plan.intro, ...plan.loop], [plan]);
  const restCount = plan.intro.length;
  const looping = plan.loop.length > 0;
  const [index, setIndex] = useState(0);
  const [seenPlan, setSeenPlan] = useState(plan);

  if (seenPlan !== plan) {
    setSeenPlan(plan);
    setIndex((current) => (current >= restCount ? restCount : Math.min(current, frames.length)));
  }

  useEffect(() => {
    if (reduced || !enabled || paused || index >= frames.length) return;
    const wait = index === 0 ? delay : frames[index].wait;
    const id = setTimeout(() => {
      const next = index + 1;
      setIndex(looping && next >= frames.length ? restCount : next);
    }, wait);
    return () => {
      clearTimeout(id);
    };
  }, [delay, enabled, frames, index, looping, paused, reduced, restCount]);

  const shown = reduced ? restCount : index;
  const frame = shown === 0 ? EMPTY : frames[shown - 1];
  const upcoming = reduced ? undefined : frames[index];

  return {
    text: frame.text,
    cursor: frame.cursor,
    key: frame.key,
    done: shown >= restCount,
    holding: upcoming?.hold === true,
  };
}
