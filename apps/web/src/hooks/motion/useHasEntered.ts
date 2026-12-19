import { useEffect, useState, type RefObject } from 'react';

export function useHasEntered(ref: RefObject<Element | null>, threshold = 0.4): boolean {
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
      { threshold },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref, threshold]);

  return entered;
}
