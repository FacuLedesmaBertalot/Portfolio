import { useRef, type ReactNode } from 'react';
import { useInView } from '@/hooks/motion/useInView';
import { usePageVisible } from '@/hooks/motion/usePageVisible';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import {
  parallaxState,
  useScrollParallax,
  type ParallaxRest,
} from '@/hooks/motion/useScrollParallax';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';

interface ParallaxSceneProps {
  children: ReactNode;
  className?: string;
  range?: number;
  rest?: ParallaxRest;
}

export function ParallaxScene({
  children,
  className,
  range = 40,
  rest = 'center',
}: Readonly<ParallaxSceneProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref);
  const pageVisible = usePageVisible();
  useScrollParallax(ref, {
    state: parallaxState(reduced, inView && pageVisible),
    rest,
    range,
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={cssVars({ '--parallax-range': `${String(range)}px` })}
      className={cx('pointer-events-none relative overflow-hidden', className)}
    >
      {children}
    </div>
  );
}

interface ParallaxLayerProps {
  speed: number;
  children: ReactNode;
  className?: string;
}

export function ParallaxLayer({ speed, children, className }: Readonly<ParallaxLayerProps>) {
  return (
    <div data-speed={speed} className={cx('absolute inset-0', className)}>
      {children}
    </div>
  );
}
