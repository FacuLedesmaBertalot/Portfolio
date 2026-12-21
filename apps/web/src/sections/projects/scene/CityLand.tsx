import { RockHeap } from '@/components/scene/stone/RockHeap';
import {
  farRange,
  foothills,
  footGullies,
  mindolluin,
  slopeGullies,
  slopeHatch,
  slopeShards,
  slopeWarmth,
} from '@/lib/scene/minasTirith/mountain';
import {
  farSlabs,
  field,
  fieldBands,
  fieldStreaks,
  looseSlabs,
  meadow,
  meadowBands,
  meadowGrass,
  meadowLight,
  nearSlabs,
  roads,
} from '@/lib/scene/minasTirith/pelennor';
import { SLAB_ROCK } from '@/sections/projects/scene/cityTones';

export function FarRange() {
  return (
    <g>
      <path d={farRange.body} fill="url(#projects-far)" />
      <path d={farRange.shades} fill="url(#projects-far-shade)" />
    </g>
  );
}

export function Mindolluin() {
  return (
    <g>
      <path d={mindolluin.body} fill="url(#projects-rock)" />
      <g clipPath="url(#projects-rock-clip)">
        <path d={mindolluin.shades} fill="url(#projects-rock-shade)" />
        <path d={slopeShards} className="fill-cloud-50/55 dark:fill-cloud-600/25" />
        <g fill="none" strokeLinecap="round">
          <path
            d={slopeGullies}
            strokeWidth="1.2"
            className="stroke-cloud-700/35 dark:stroke-cloud-950/70"
          />
          <path
            d={slopeHatch}
            strokeWidth="0.9"
            className="stroke-cloud-700/25 dark:stroke-cloud-600/25"
          />
        </g>
      </g>
      <path
        d={mindolluin.edge}
        fill="none"
        strokeWidth="1.2"
        strokeLinejoin="round"
        className="stroke-cloud-600/45 dark:stroke-cloud-600/50"
      />
    </g>
  );
}

export function Foothills() {
  return (
    <g>
      <path d={foothills.body} fill="url(#projects-foot)" />
      <g clipPath="url(#projects-foot-clip)">
        <path d={slopeWarmth} className="fill-ochre-300/25 dark:fill-ochre-900/25" />
        <path d={foothills.shades} fill="url(#projects-foot-shade)" />
        <path
          d={footGullies}
          fill="none"
          strokeWidth="1"
          strokeLinecap="round"
          className="stroke-cloud-700/30 dark:stroke-cloud-950/60"
        />
      </g>
      <path
        d={foothills.edge}
        fill="none"
        strokeWidth="1"
        strokeLinejoin="round"
        className="stroke-cloud-600/35 dark:stroke-cloud-600/40"
      />
    </g>
  );
}

export function Pelennor() {
  return (
    <g>
      <path d={field} fill="url(#projects-field)" />
      <g clipPath="url(#projects-field-clip)">
        <path d={fieldBands} className="fill-ochre-400/12 dark:fill-cloud-950/30" />
        <path d={roads} className="fill-ochre-100/90 dark:fill-cloud-600/40" />
        <path
          d={fieldStreaks}
          fill="none"
          strokeWidth="1.1"
          strokeLinecap="round"
          className="stroke-ochre-600/25 dark:stroke-cloud-600/20"
        />
      </g>
    </g>
  );
}

export function Meadow() {
  return (
    <g>
      <path d={meadow} fill="url(#projects-meadow)" />
      <g clipPath="url(#projects-meadow-clip)">
        <path d={meadowBands} className="fill-ochre-600/15 dark:fill-cloud-950/35" />
        <g fill="none" strokeLinecap="round">
          <path
            d={meadowGrass}
            strokeWidth="1.3"
            className="stroke-ochre-600/55 dark:stroke-ochre-800/70"
          />
          <path
            d={meadowLight}
            strokeWidth="1.1"
            className="stroke-ochre-200/80 dark:stroke-cloud-600/35"
          />
        </g>
      </g>
      <RockHeap blocks={farSlabs} tones={SLAB_ROCK} pen={0.8} />
    </g>
  );
}

export function NearSlabs() {
  return (
    <g>
      <RockHeap blocks={looseSlabs} tones={SLAB_ROCK} />
      <RockHeap blocks={nearSlabs} tones={SLAB_ROCK} />
    </g>
  );
}
