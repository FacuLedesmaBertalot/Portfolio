import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import { homeMemory } from '@/lib/projects/homeMemory';

export function useHomeScroll() {
  const { hash, key } = useLocation();
  const type: string = useNavigationType();

  useEffect(() => {
    const saved = type === 'POP' ? homeMemory.scrollY : null;
    homeMemory.scrollY = null;
    const frame = requestAnimationFrame(() => {
      if (saved !== null) window.scrollTo({ top: saved, behavior: 'instant' });
      else if (hash)
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      else if (type === 'PUSH') window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [key, hash, type]);
}
