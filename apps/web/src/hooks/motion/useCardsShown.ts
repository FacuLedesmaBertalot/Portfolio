import { useEffect, useState, type RefObject } from 'react';
import { cardsShown, stageTopPx } from '@/lib/ui/scrollSteps';

export function useCardsShown(trackRef: RefObject<HTMLElement | null>, total: number): number {
  const [shown, setShown] = useState(1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setShown(cardsShown(stageTopPx - track.getBoundingClientRect().top, total));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [trackRef, total]);

  return shown;
}
