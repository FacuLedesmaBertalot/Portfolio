import {
  eyeAura,
  eyeFlames,
  eyePupil,
  eyeVeins,
  hornLights,
  hornRims,
  horns,
  hornShade,
} from '@/lib/scene/baradDur/eye';
import { MODEL_FIT } from '@/lib/scene/baradDur/model';
import { animated, FROM_CENTER } from '@/lib/scene/sceneClasses';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';
import { PEN, STONE } from '@/components/scene/stone/stoneTones';

const FLICKER = animated('animate-flicker');

function Horns() {
  return (
    <g>
      <path d={horns} className={STONE.mid} />
      <path d={hornShade} className={STONE.dark} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={hornLights} strokeWidth="0.9" className={PEN.light} />
        <path d={hornRims} strokeWidth="1.6" className={cx(FLICKER, 'stroke-flame-500/70')} />
        <path d={horns} strokeWidth="1.1" className={PEN.edge} />
      </g>
    </g>
  );
}

export function EyeOfFire() {
  return (
    <g transform={MODEL_FIT}>
      <path
        d={eyeAura}
        className={cx(
          FROM_CENTER,
          animated('animate-pulse-glow'),
          'fill-flame-400/15 dark:fill-flame-500/20',
        )}
      />
      <path
        d={eyeFlames.ember}
        style={cssVars({ '--flicker-duration': '1.7s' })}
        className={cx(FLICKER, 'fill-amber-500')}
      />
      <path d={eyeFlames.fire} className="fill-flame-500" />
      <path d={eyeFlames.gold} className="fill-flame-400" />
      <path
        d={eyeVeins}
        fill="none"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="stroke-amber-500/45"
      />
      <path
        d={eyeFlames.core}
        style={cssVars({ '--flicker-delay': '-0.8s', '--flicker-duration': '2.3s' })}
        className={cx(FLICKER, 'fill-flame-300')}
      />
      <path d={eyePupil} className={cx(FROM_CENTER, animated('animate-eye-scan'), STONE.hollow)} />
      <Horns />
    </g>
  );
}
