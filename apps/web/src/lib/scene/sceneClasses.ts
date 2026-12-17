import { cx } from '@/lib/ui/cx';

const PAUSABLE = 'group-data-[running=false]:[animation-play-state:paused]';

export const FROM_CENTER = 'origin-center [transform-box:fill-box]';

export function animated(name: string): string {
  return cx(PAUSABLE, name, 'motion-reduce:animate-none');
}
