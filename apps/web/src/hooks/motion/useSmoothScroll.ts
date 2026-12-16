import { useEffect } from 'react';
import { startSmoothScroll } from '@/lib/scroll/smoothScroll';

/** Scroll suave con la rueda mientras `enabled` (apagado con movimiento reducido). */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => (enabled ? startSmoothScroll() : undefined), [enabled]);
}
