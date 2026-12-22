import { bed } from '@/lib/scene/shire/garden';
import { bank, flags, hill, swells, terrace } from '@/lib/scene/shire/hill';
import {
  blueDowns,
  cloudShade,
  fields,
  hedgerows,
  horizon,
  lane,
  meadow,
  river,
  roundHill,
  valley,
} from '@/lib/scene/shire/land';
import { Shrubs } from '@/sections/contact/scene/ShireGrowth';
import { HEDGE, LAND_INK, PETAL } from '@/sections/contact/scene/shireTones';

const SUNLIT = 'stroke-moss-100/80 dark:stroke-moss-600/50';
const SHADED = 'stroke-moss-700/45 dark:stroke-moss-900';
const LANE = 'fill-ochre-200 dark:fill-ochre-800';

export function Downs() {
  return (
    <g>
      <path d={horizon.body} fill="url(#contact-horizon)" />
      <path d={blueDowns.body} fill="url(#contact-blue)" />
      <path d={roundHill.body} fill="url(#contact-round)" />
      <g clipPath="url(#contact-round-clip)">
        <path d={fields.gold} className="fill-ochre-300/75 dark:fill-ochre-800/60" />
        <path d={fields.fresh} className="fill-moss-200/85 dark:fill-moss-700/70" />
        <path d={fields.dark} className="fill-moss-500/60 dark:fill-moss-900/70" />
        <path d={cloudShade} className="fill-moss-700/14 dark:fill-cloud-950/25" />
      </g>
      <path d={roundHill.edge} fill="none" strokeWidth="0.9" className={LAND_INK} />
      <Shrubs shrubs={hedgerows} tones={HEDGE} />
    </g>
  );
}

export function Valley() {
  return (
    <g>
      <path d={valley.body} fill="url(#contact-valley)" />
      <g clipPath="url(#contact-valley-clip)">
        <path d={meadow.dark} className="fill-moss-600/30 dark:fill-moss-900/60" />
        <path d={meadow.light} className="fill-moss-200/40 dark:fill-moss-700/35" />
        <path d={meadow.hatch} fill="none" strokeWidth="1" className={SHADED} />
      </g>
      <path
        d={river}
        strokeWidth="1"
        className="fill-sky-200 stroke-moss-700/50 dark:fill-cloud-600 dark:stroke-moss-900"
      />
      <path d={lane} strokeWidth="0.8" className={`${LANE} ${LAND_INK}`} />
      <path d={valley.edge} fill="none" strokeWidth="1" className={LAND_INK} />
    </g>
  );
}

export function KitchenGarden() {
  return (
    <g fill="none" strokeLinecap="round">
      <path
        d={bed.soil}
        strokeWidth="1"
        className="fill-ochre-600 stroke-ochre-800/60 dark:fill-ochre-900 dark:stroke-cloud-950"
      />
      <path d={bed.rows} strokeWidth="5" className="stroke-ochre-700/60 dark:stroke-cloud-950/50" />
      <path d={bed.sprouts} className="fill-moss-400 dark:fill-moss-700" />
      <path d={bed.poles} strokeWidth="2" className="stroke-ochre-200 dark:stroke-ochre-700" />
    </g>
  );
}

export function Hill() {
  return (
    <g strokeLinecap="round">
      <path
        d={hill.crest}
        fill="none"
        strokeWidth="1.6"
        className="stroke-moss-500 dark:stroke-moss-800"
      />
      <path d={hill.body} fill="url(#contact-hill)" />
      <g clipPath="url(#contact-hill-clip)">
        <path d={swells.dark} className="fill-moss-600/35 dark:fill-moss-900/55" />
        <path d={swells.light} className="fill-moss-100/55 dark:fill-moss-600/25" />
        <path d={hill.shaded} fill="none" strokeWidth="1.3" className={SHADED} />
        <path d={hill.sunlit} fill="none" strokeWidth="1.5" className={SUNLIT} />
        <path d={hill.daisies} className={PETAL} />
      </g>
      <path d={hill.edge} fill="none" strokeWidth="1.1" className={LAND_INK} />
    </g>
  );
}

export function Terrace() {
  return (
    <g>
      <path d={terrace} fill="url(#contact-terrace)" strokeWidth="1" className={LAND_INK} />
      <g clipPath="url(#contact-terrace-clip)">
        <path
          d={flags.dark}
          className="fill-ochre-300 dark:fill-[color-mix(in_oklab,var(--color-ochre-800)_45%,var(--color-cloud-800))]"
        />
        <path
          d={flags.light}
          className="fill-ochre-100/80 dark:fill-[color-mix(in_oklab,var(--color-ochre-700)_38%,var(--color-cloud-700))]"
        />
      </g>
    </g>
  );
}

export function Bank() {
  return (
    <g strokeLinecap="round">
      <path d={bank.body} fill="url(#contact-bank)" />
      <g clipPath="url(#contact-bank-clip)">
        <path d={bank.shaded} fill="none" strokeWidth="1.4" className={SHADED} />
        <path d={bank.sunlit} fill="none" strokeWidth="1.6" className={SUNLIT} />
        <path d={bank.daisies} className={PETAL} />
      </g>
      <path d={bank.edge} fill="none" strokeWidth="1.2" className={LAND_INK} />
    </g>
  );
}
