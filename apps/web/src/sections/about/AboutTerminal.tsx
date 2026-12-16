import { useRef } from 'react';
import { TerminalWindow } from '@/components/typewriter/TerminalWindow';
import { useHasEntered } from '@/hooks/motion/useHasEntered';

/** La terminal empieza a escribir cuando se la ve, no al cargar la página. */
export function AboutTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useHasEntered(ref);

  return (
    <div ref={ref} className="max-w-md">
      <TerminalWindow ready={entered} />
    </div>
  );
}
