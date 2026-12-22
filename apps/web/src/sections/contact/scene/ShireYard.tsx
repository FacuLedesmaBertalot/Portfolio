import { hearthSmoke } from '@/lib/scene/shire/air';
import { bench, footFlowers, footShrubs, jug, pot } from '@/lib/scene/shire/garden';
import { chimneys } from '@/lib/scene/shire/smial';
import { animated, FROM_CENTER } from '@/lib/scene/sceneClasses';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';
import { Shrubs, Trees } from '@/sections/contact/scene/ShireGrowth';
import { HEDGE, PETAL, STONE } from '@/sections/contact/scene/shireTones';

const WOOD = 'fill-ochre-600 stroke-ochre-900/70 dark:fill-ochre-800 dark:stroke-cloud-950';
const POT =
  'fill-[color-mix(in_oklab,var(--color-amber-600)_45%,var(--color-ochre-500))] stroke-ochre-900/60 dark:fill-ochre-800 dark:stroke-cloud-950';

export function Chimneys() {
  return (
    <g strokeLinejoin="round">
      {chimneys.map(({ key, stack, shade, cap, pot: mouth, lines, stones }) => (
        <g key={key}>
          <path d={stack} strokeWidth="1" className={`${STONE.wall} ${STONE.archInk}`} />
          <path d={stones} className={STONE.block} />
          <path d={lines} fill="none" strokeWidth="0.8" className={STONE.joint} />
          <path d={shade} className={STONE.shadow} />
          <path d={cap} strokeWidth="1" className={`${STONE.arch} ${STONE.archInk}`} />
          <path d={mouth} className="fill-ochre-900 dark:fill-cloud-950" />
        </g>
      ))}
    </g>
  );
}

export function HearthSmoke() {
  const [x, y] = chimneys[0].mouth;
  return (
    <g>
      {hearthSmoke.map(({ dx, delay, duration, r }) => (
        <ellipse
          key={delay}
          cx={x}
          cy={y}
          rx={r * 1.2}
          ry={r}
          fill="url(#contact-smoke)"
          style={cssVars({
            '--smoke-dx': `${String(dx)}px`,
            '--smoke-rise': '-190px',
            '--smoke-delay': delay,
            '--smoke-duration': duration,
          })}
          className={cx(FROM_CENTER, animated('animate-smoke'), 'opacity-0')}
        />
      ))}
    </g>
  );
}

export function Yard() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Shrubs shrubs={footShrubs} tones={HEDGE} />
      <path d={footFlowers} className={PETAL} />
      <path d={bench.legs} fill="none" strokeWidth="5" className="stroke-ochre-800" />
      <path d={bench.back} strokeWidth="1" className={WOOD} />
      <path d={bench.seat} strokeWidth="1" className={WOOD} />
      <Trees trees={[pot.tree]} />
      <path d={pot.clay} strokeWidth="1" className={POT} />
      <path d={pot.rim} strokeWidth="1" className={POT} />
      <path
        d={jug.handle}
        fill="none"
        strokeWidth="4"
        className="stroke-sky-800 dark:stroke-sky-900"
      />
      <path
        d={jug.body}
        strokeWidth="1"
        className="fill-sky-700 stroke-cloud-900/60 dark:fill-sky-900"
      />
    </g>
  );
}
