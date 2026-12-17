import { useEffect, type RefObject } from 'react';
import { scrollToY } from '@/lib/scroll/smoothScroll';
import { createStepGate } from '@/lib/scroll/stepGate';
import { nextStop, stageTopPx } from '@/lib/ui/scrollSteps';

const linePx = 33;
const travelMs = 500;

function isVertical(event: WheelEvent): boolean {
  return !event.ctrlKey && Math.abs(event.deltaY) > Math.abs(event.deltaX);
}

export function useStepScroll(trackRef: RefObject<HTMLElement | null>, total: number): void {
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const gate = createStepGate();
    let target = { stop: 0, until: 0 };

    const onWheel = (event: WheelEvent) => {
      if (!isVertical(event)) return;
      const actual = stageTopPx - track.getBoundingClientRect().top;
      const scrolled = event.timeStamp < target.until ? target.stop : actual;
      const delta = event.deltaMode === 1 ? event.deltaY * linePx : event.deltaY;
      const stop = nextStop(scrolled, delta, total);
      const verdict = gate(event.timeStamp, delta, stop !== null);
      if (verdict === 'free') return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (verdict === 'step' && stop !== null) {
        target = { stop, until: event.timeStamp + travelMs };
        scrollToY(window.scrollY - actual + stop);
      }
    };

    const options = { capture: true, passive: false } as const;
    window.addEventListener('wheel', onWheel, options);
    return () => {
      window.removeEventListener('wheel', onWheel, options);
    };
  }, [trackRef, total]);
}
