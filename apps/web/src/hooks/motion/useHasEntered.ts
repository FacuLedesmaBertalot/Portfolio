import { useEffect, useState, type RefObject } from 'react';

/** Pasa a `true` la primera vez que el elemento se ve en pantalla, y ya no vuelve atrás. */
export function useHasEntered(ref: RefObject<Element | null>): boolean {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setEntered(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref]);

  return entered;
}
