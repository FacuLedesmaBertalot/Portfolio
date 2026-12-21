import { relayProps, type RelayKind } from '@/lib/scene/relay/relayAttrs';
import { brightCurrents, deepCurrents, type Fall } from '@/lib/scene/rivendel/water';
import { animated } from '@/lib/scene/sceneClasses';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';
import { WATER } from '@/sections/certificates/scene/valeTones';

interface FallsProps {
  relay: RelayKind;
  falls: readonly Fall[];
  className?: string;
}

const CURRENTS = [
  [deepCurrents, WATER.deep, 1.1],
  [brightCurrents, WATER.bright, 1.5],
] as const;

export function Falls({ relay, falls, className }: Readonly<FallsProps>) {
  return (
    <div {...relayProps(relay)} className="absolute inset-0">
      {falls.map(({ key, box, clip, seconds, delay }) => (
        <div
          key={key}
          style={{ ...box, clipPath: clip }}
          className={cx(
            'absolute overflow-hidden mask-[linear-gradient(to_bottom,transparent,black_3%,black_62%,transparent)]',
            WATER.bed,
            className,
          )}
        >
          <svg
            viewBox="0 0 100 200"
            preserveAspectRatio="none"
            fill="none"
            style={cssVars({ '--pour-duration': seconds, '--pour-delay': delay })}
            className={cx('absolute inset-x-0 bottom-0 h-[200%] w-full', animated('animate-pour'))}
          >
            {CURRENTS.map(([d, stroke, width]) => (
              <path
                key={stroke}
                d={d}
                strokeWidth={width}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className={stroke}
              />
            ))}
          </svg>
        </div>
      ))}
    </div>
  );
}
