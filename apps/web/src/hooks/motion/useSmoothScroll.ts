import { useEffect } from 'react';
import { startSmoothScroll } from '@/lib/scroll/smoothScroll';

export function useSmoothScroll(enabled: boolean) {
  useEffect(() => (enabled ? startSmoothScroll() : undefined), [enabled]);
}
