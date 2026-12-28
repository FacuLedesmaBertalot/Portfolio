import { useEffect } from 'react';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { canFade, fadeToAnchor, farAnchorTarget } from '@/lib/scroll/anchorFade';

export function useAnchorFade(): void {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !canFade()) return;
    const onClick = (event: MouseEvent) => {
      const target = farAnchorTarget(event);
      if (!target) return;
      event.preventDefault();
      fadeToAnchor(target);
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
    };
  }, [reduced]);
}
