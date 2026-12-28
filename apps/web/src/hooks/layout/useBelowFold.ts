import { startTransition, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { canDeferSections } from '@/lib/routing/initialLoad';

function isAnchorClick({ target }: MouseEvent): boolean {
  return target instanceof Element && target.closest('a[href^="#"]') !== null;
}

export function useBelowFold(): boolean {
  const [ready, setReady] = useState(() => !canDeferSections());

  useEffect(() => {
    if (ready) return;
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => {
        startTransition(() => {
          setReady(true);
        });
      });
    });
    const showBeforeJumping = (event: MouseEvent) => {
      if (!isAnchorClick(event)) return;
      flushSync(() => {
        setReady(true);
      });
    };
    document.addEventListener('click', showBeforeJumping, true);
    return () => {
      document.removeEventListener('click', showBeforeJumping, true);
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [ready]);

  return ready;
}
