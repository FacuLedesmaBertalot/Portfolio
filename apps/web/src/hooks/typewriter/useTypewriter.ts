import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';

interface TypewriterOptions {
  speed: number;
  delay?: number;
  enabled?: boolean;
}

export function useTypewriter(
  text: string,
  { speed, delay = 0, enabled = true }: Readonly<TypewriterOptions>,
) {
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const done = reduced || finished;
  const { length } = text;

  useEffect(() => {
    if (done || !enabled) return;
    const id = setTimeout(
      () => {
        setCount(count + 1);
        if (count + 1 >= length) setFinished(true);
      },
      count === 0 ? delay : speed,
    );
    return () => {
      clearTimeout(id);
    };
  }, [count, delay, done, enabled, length, speed]);

  return { typed: done ? text : text.slice(0, count), done };
}
