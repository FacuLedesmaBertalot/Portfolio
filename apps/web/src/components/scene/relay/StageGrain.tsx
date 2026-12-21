import { relayStill } from '@/lib/scene/relay/relayAttrs';

export function StageGrain() {
  return (
    <div
      {...relayStill}
      className="absolute inset-0 [@media(min-width:96rem)_and_(min-resolution:2dppx)]:hidden"
    >
      <div className="absolute inset-0 bg-grain opacity-[0.07] dark:opacity-[0.09] dark:invert" />
    </div>
  );
}
