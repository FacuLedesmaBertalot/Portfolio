import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { SCENE_APPROACH } from '@/lib/scene/approach';

const AROUND = '25% 0px';

export function useNearViewport(elementId: string | undefined): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = elementId ? document.getElementById(elementId) : null;
    if (near || !element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: AROUND },
    );
    observer.observe(element);
    const showNow = () => {
      flushSync(() => {
        setNear(true);
      });
    };
    element.addEventListener(SCENE_APPROACH, showNow);
    return () => {
      element.removeEventListener(SCENE_APPROACH, showNow);
      observer.disconnect();
    };
  }, [elementId, near]);

  return near;
}
