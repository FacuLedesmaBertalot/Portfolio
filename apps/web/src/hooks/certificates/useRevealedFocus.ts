import { useLayoutEffect, useRef, type RefObject } from 'react';

export function useRevealedFocus(listRef: RefObject<HTMLElement | null>, shown: number) {
  const pending = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (pending.current === null) return;
    const rows = listRef.current?.querySelectorAll<HTMLElement>('[data-certificate]');
    rows?.[pending.current]?.focus({ preventScroll: true });
    pending.current = null;
  }, [listRef, shown]);

  return (index: number) => {
    pending.current = index;
  };
}
