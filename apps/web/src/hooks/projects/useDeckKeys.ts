import { useEffect, type RefObject } from 'react';

const steps: Partial<Record<string, -1 | 1>> = { ArrowLeft: -1, ArrowRight: 1 };

export function useDeckKeys(ref: RefObject<HTMLElement | null>, onStep: (step: -1 | 1) => void) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const step = steps[event.key];
      if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      if (element.contains(document.activeElement)) element.focus({ preventScroll: true });
      onStep(step);
    };
    element.addEventListener('keydown', onKeyDown);
    return () => {
      element.removeEventListener('keydown', onKeyDown);
    };
  }, [ref, onStep]);
}
