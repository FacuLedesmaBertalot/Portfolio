import { RockHeap } from '@/components/scene/stone/RockHeap';
import { farCrag, nearFloor, nearRocks, nearRun } from '@/lib/scene/blackGate/crags';
import {
  hillBlooms,
  hillGullies,
  hills,
  plain,
  plainBlooms,
  plainHatch,
  plainStreaks,
  road,
} from '@/lib/scene/blackGate/pass';
import { FAR_ROCK, NEAR_ROCK } from '@/sections/stack/scene/gateTones';

export function Hills() {
  return (
    <g>
      <path d={hills} fill="url(#stack-hills)" />
      <g clipPath="url(#stack-hills-clip)">
        <path d={hillBlooms} className="fill-cloud-400/20 dark:fill-cloud-950/40" />
        <path
          d={hillGullies}
          fill="none"
          strokeWidth="1"
          strokeLinecap="round"
          className="stroke-cloud-600/30 dark:stroke-cloud-950/60"
        />
      </g>
    </g>
  );
}

export function Plain() {
  return (
    <g>
      <path d={plain} fill="url(#stack-plain)" />
      <g clipPath="url(#stack-plain-clip)">
        <path d={plainBlooms} className="fill-cloud-400/12 dark:fill-cloud-950/30" />
        <path d={road} className="fill-ochre-100/80 dark:fill-cloud-700/35" />
        <g fill="none" strokeLinecap="round">
          <path
            d={plainStreaks}
            strokeWidth="1.2"
            className="stroke-cloud-600/25 dark:stroke-cloud-950/50"
          />
          <path
            d={plainHatch}
            strokeWidth="0.9"
            className="stroke-cloud-700/30 dark:stroke-cloud-600/25"
          />
        </g>
      </g>
      <RockHeap blocks={farCrag} tones={FAR_ROCK} pen={0.6} />
    </g>
  );
}

export function NearRocks() {
  return (
    <g>
      <path d={nearFloor} fill="url(#stack-near)" />
      <RockHeap blocks={nearRun} tones={NEAR_ROCK} />
      <RockHeap blocks={nearRocks} tones={NEAR_ROCK} />
    </g>
  );
}
