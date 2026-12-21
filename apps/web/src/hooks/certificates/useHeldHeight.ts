import { useEffect, type RefObject } from 'react';

export function useHeldHeight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let width = window.innerWidth;
    const release = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      ref.current?.style.removeProperty('min-height');
    };
    window.addEventListener('resize', release);
    return () => {
      window.removeEventListener('resize', release);
    };
  }, [ref]);

  return () => {
    const node = ref.current;
    if (node) node.style.minHeight = `${String(node.getBoundingClientRect().height)}px`;
  };
}
