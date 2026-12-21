import { relayStill } from '@/lib/scene/relay/relayAttrs';
import { leaves } from '@/lib/scene/rivendel/air';
import { animated } from '@/lib/scene/sceneClasses';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';
import { LEAF } from '@/sections/certificates/scene/valeTones';

export function ValeLeaves() {
  return (
    <div {...relayStill} className="absolute inset-0 hidden motion-reduce:hidden lg:block">
      {leaves.map(({ key, tone, vars }) => (
        <div
          key={key}
          style={cssVars(vars)}
          className={cx(
            'absolute -top-6 bottom-0 left-(--leaf-x) opacity-0',
            animated('animate-leaf-fall'),
          )}
        >
          <svg
            viewBox="0 0 20 20"
            className={cx('size-(--leaf-size)', LEAF[tone], animated('animate-leaf-spin'))}
          >
            <path d="M2 18C3 8 8 2 18 2C18 12 12 17 4 16Z" fill="currentColor" />
          </svg>
        </div>
      ))}
    </div>
  );
}
