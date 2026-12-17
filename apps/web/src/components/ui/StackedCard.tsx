import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';

const peekRem = 3.25;
const shrinkPerCard = 0.035;

interface StackedCardProps {
  index: number;
  shown: number;
  children: ReactNode;
}

export function StackedCard({ index, shown, children }: Readonly<StackedCardProps>) {
  const depth = shown - 1 - index;
  return (
    <Card
      className={cx(
        'col-start-1 row-start-1 mt-(--stack-offset) self-start origin-top scale-(--stack-scale) transition-[opacity,translate,scale] duration-[350ms] ease-out-expo',
        depth < 0 && 'pointer-events-none translate-y-24 opacity-0',
      )}
      style={cssVars({
        '--stack-offset': `${String(index * peekRem)}rem`,
        '--stack-scale': String(1 - Math.max(depth, 0) * shrinkPerCard),
      })}
    >
      {children}
    </Card>
  );
}
