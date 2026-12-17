import { useRef, type ReactNode } from 'react';
import { StackedCard } from '@/components/ui/StackedCard';
import { useCardsShown } from '@/hooks/motion/useCardsShown';
import { useStepScroll } from '@/hooks/motion/useStepScroll';
import { cssVars } from '@/lib/ui/cssVars';
import { stepPx } from '@/lib/ui/scrollSteps';

const holdPx = 200;

export interface StackItem {
  id: string;
  content: ReactNode;
}

export function PinnedStack({ items }: Readonly<{ items: readonly StackItem[] }>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const shown = useCardsShown(trackRef, items.length);
  useStepScroll(trackRef, items.length);
  const trackExtra = (items.length - 1) * stepPx + holdPx;
  return (
    <div ref={trackRef}>
      <div className="sticky top-20 grid">
        {items.map((item, index) => (
          <StackedCard key={item.id} index={index} shown={shown}>
            {item.content}
          </StackedCard>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="h-(--track-extra)"
        style={cssVars({ '--track-extra': `${String(trackExtra)}px` })}
      />
    </div>
  );
}
