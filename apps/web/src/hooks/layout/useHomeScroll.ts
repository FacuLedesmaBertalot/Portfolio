import { useEffect, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import { homeMemory } from '@/lib/projects/homeMemory';
import { readRouteState } from '@/lib/routing/routeState';

export function useHomeScroll() {
  const location = useLocation();
  const { hash, key } = location;
  const type: string = useNavigationType();
  const [arrival] = useState(location);
  const anchor = type === 'POP' && location !== arrival;
  const keep = type === 'REPLACE' && readRouteState(location.state).keepScroll === true;

  useEffect(() => {
    if (keep || anchor) return;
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
  }, [key, hash, type, keep, anchor]);
}
