import {
  cragHatch,
  cragLight,
  cragShade,
  cragShards,
  farShade,
  farWall,
  gorgeSide,
  greatWall,
  hillside,
  nearLeft,
  nearRight,
  slopeGold,
  slopeHatch,
  wallHatch,
  wallLight,
  wallShade,
  wallWarmth,
} from '@/lib/scene/rivendel/cliffs';
import { spurs } from '@/lib/scene/rivendel/spurs';

const EDGE = 'stroke-cloud-700/45 dark:stroke-cloud-950/70';
const HATCH = 'stroke-cloud-700/25 dark:stroke-cloud-950/45';

export function FarWall() {
  return (
    <g>
      <path d={farWall.body} fill="url(#certificates-far)" />
      <path
        d={farShade}
        clipPath="url(#certificates-far-clip)"
        className="fill-sky-300/25 dark:fill-cloud-900/40"
      />
    </g>
  );
}

export function GreatWall() {
  return (
    <g>
      <path d={greatWall.body} fill="url(#certificates-wall)" />
      <g clipPath="url(#certificates-wall-clip)">
        <path d={wallWarmth} className="fill-ochre-400/20 dark:fill-ochre-800/20" />
        <path d={wallShade} className="fill-cloud-600/22 dark:fill-cloud-950/40" />
        <path d={wallLight} className="fill-cloud-50/40 dark:fill-cloud-600/18" />
        <path d={wallHatch} fill="none" strokeWidth="0.9" className={HATCH} />
      </g>
      <path d={greatWall.edge} fill="none" strokeWidth="1.1" className={EDGE} />
    </g>
  );
}

export function Hillside() {
  return (
    <g>
      <path d={gorgeSide.body} fill="url(#certificates-gorge)" />
      <path d={gorgeSide.edge} fill="none" strokeWidth="1" className={EDGE} />
      <path d={hillside.body} fill="url(#certificates-hill)" />
      <g clipPath="url(#certificates-hill-clip)">
        <path d={cragShade} className="fill-cloud-600/28 dark:fill-cloud-950/45" />
        <path d={cragLight} className="fill-cloud-50/50 dark:fill-cloud-600/22" />
        <path d={cragShards} className="fill-cloud-50/60 dark:fill-cloud-600/25" />
        <path d={cragHatch} fill="none" strokeWidth="0.9" className={HATCH} />
        <path d={slopeGold} className="fill-ochre-400/35 dark:fill-ochre-800/35" />
        <path
          d={slopeHatch}
          fill="none"
          strokeWidth="1"
          className="stroke-ochre-700/40 dark:stroke-ochre-700/40"
        />
      </g>
      <path d={hillside.edge} fill="none" strokeWidth="1.1" className={EDGE} />
    </g>
  );
}

export function Spurs() {
  return (
    <g>
      <path
        d={spurs.body}
        strokeWidth="1"
        className="fill-cloud-400 stroke-cloud-800/60 dark:fill-cloud-800 dark:stroke-cloud-950"
      />
      <path d={spurs.shade} className="fill-cloud-700/40 dark:fill-cloud-950/50" />
      <path d={spurs.moss} className="fill-ochre-400/50 dark:fill-ochre-800/45" />
    </g>
  );
}

const NEAR = [
  ['near-left', nearLeft],
  ['near-right', nearRight],
] as const;

export function NearCliffs() {
  return (
    <g>
      {NEAR.map(([name, cliff]) => (
        <g key={name}>
          <path d={cliff.body} fill="url(#certificates-near)" />
          <g clipPath={`url(#certificates-${name}-clip)`}>
            <path d={cliff.shade} className="fill-cloud-800/35 dark:fill-cloud-950/60" />
            <path d={cliff.light} className="fill-cloud-300/35 dark:fill-cloud-700/35" />
            <path d={cliff.moss} className="fill-ochre-500/20 dark:fill-ochre-800/25" />
          </g>
          <path
            d={cliff.edge}
            fill="none"
            strokeWidth="1.4"
            className="stroke-cloud-900/60 dark:stroke-cloud-950"
          />
        </g>
      ))}
    </g>
  );
}
