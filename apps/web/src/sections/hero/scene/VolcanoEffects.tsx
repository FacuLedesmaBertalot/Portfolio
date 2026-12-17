import { CRATER } from '@/lib/scene/mountainScene';
import { animated, FROM_CENTER } from '@/lib/scene/sceneClasses';
import { embers, lavaVeins, smokePuffs } from '@/lib/scene/volcanoEffects';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';

const GLOW_BY_ROLE =
  'opacity-70 transition-opacity duration-700 group-data-[role=backend]:opacity-100 group-data-[role=frontend]:opacity-40';

export function CraterGlow() {
  return (
    <g className={GLOW_BY_ROLE}>
      <circle
        cx={CRATER.x}
        cy={CRATER.y}
        r="160"
        fill="url(#hero-crater-glow)"
        className={cx(FROM_CENTER, animated('animate-pulse-glow'), 'text-amber-400')}
      />
    </g>
  );
}

export function HorizonGlow() {
  return (
    <ellipse
      cx={CRATER.x}
      cy={CRATER.y + 70}
      rx="760"
      ry="170"
      fill="url(#hero-crater-glow)"
      className="text-amber-400 opacity-45 transition-opacity duration-700 group-data-[role=backend]:opacity-70 group-data-[role=frontend]:opacity-25"
    />
  );
}

export function LavaVeins() {
  return (
    <g className={GLOW_BY_ROLE}>
      {lavaVeins.map(({ path, delay, duration }) => (
        <g
          key={path}
          fill="none"
          strokeLinecap="round"
          style={cssVars({ '--flicker-delay': delay, '--flicker-duration': duration })}
          className={animated('animate-flicker')}
        >
          <path d={path} strokeWidth="9" className="stroke-amber-400/25" />
          <path d={path} strokeWidth="2.5" className="stroke-amber-500 dark:stroke-amber-300" />
        </g>
      ))}
      <ellipse cx={CRATER.x} cy={CRATER.y + 3} rx="34" ry="10" fill="url(#hero-crater-core)" />
      <ellipse cx={CRATER.x} cy={CRATER.y + 3} rx="7" ry="1.8" className="fill-amber-200" />
    </g>
  );
}

export function Smoke() {
  return (
    <g>
      {smokePuffs.map(({ dx, delay, duration, rx }) => (
        <ellipse
          key={delay}
          cx={CRATER.x}
          cy={CRATER.y - 8}
          rx={rx * 1.3}
          ry={rx * 0.95}
          fill="url(#hero-smoke)"
          style={cssVars({
            '--smoke-dx': `${String(dx)}px`,
            '--smoke-delay': delay,
            '--smoke-duration': duration,
          })}
          className={cx(FROM_CENTER, animated('animate-smoke'), 'opacity-0')}
        />
      ))}
    </g>
  );
}

export function Embers() {
  return (
    <g>
      {embers.map(({ x, r, dx, rise, delay, duration }) => (
        <circle
          key={delay}
          cx={x}
          cy={CRATER.y - 4}
          r={r}
          style={cssVars({
            '--ember-dx': `${String(dx)}px`,
            '--ember-rise': `${String(rise)}px`,
            '--ember-delay': delay,
            '--ember-duration': duration,
          })}
          className={cx(animated('animate-ember'), 'fill-amber-500 opacity-0 dark:fill-amber-300')}
        />
      ))}
    </g>
  );
}
