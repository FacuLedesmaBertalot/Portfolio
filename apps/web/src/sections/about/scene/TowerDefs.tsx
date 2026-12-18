import { Bloom, Wash } from '@/components/scene/SvgGradients';
import { fortressWalls } from '@/lib/scene/baradDur/fortress';
import { cliffs, spireRocks } from '@/lib/scene/baradDur/rocks';
import { spire } from '@/lib/scene/baradDur/spire';
import { crags, farRange, TOWER_WASH } from '@/lib/scene/gorgoroth';

function TowerBlooms() {
  return (
    <>
      <Bloom
        id="about-murk-ash"
        className="text-cloud-400 dark:text-cloud-700"
        core={0.7}
        hold={0.5}
      />
      <Bloom
        id="about-murk-ember"
        className="text-amber-300 dark:text-amber-800"
        core={0.45}
        hold={0.5}
      />
      <Bloom id="about-mist" className="text-cloud-50 dark:text-cloud-900" core={0.85} />
      <Bloom
        id="about-cloud-lit"
        className="text-cloud-100 dark:text-cloud-800"
        core={0.95}
        hold={0.72}
      />
      <Bloom
        id="about-cloud-shade"
        className="text-cloud-400 dark:text-cloud-900"
        core={0.8}
        hold={0.66}
      />
      <Bloom id="about-gate-glow" className="text-amber-400 dark:text-amber-500" core={0.3} />
    </>
  );
}

function TowerWashes() {
  return (
    <>
      <Wash
        id="about-far"
        span={TOWER_WASH.far}
        stops={[
          [0, 'text-sky-200 dark:text-cloud-800'],
          [0.06, 'text-sky-100 dark:text-cloud-900'],
          [0.14, 'text-cloud-50 dark:text-cloud-950', 0.4],
        ]}
      />
      <Wash
        id="about-plateau"
        span={TOWER_WASH.plateau}
        stops={[
          [0, 'text-cloud-300 dark:text-cloud-800'],
          [0.08, 'text-ochre-100 dark:text-cloud-900'],
          [0.2, 'text-cloud-50 dark:text-cloud-950', 0.6],
        ]}
      />
      <Wash
        id="about-crag"
        span={TOWER_WASH.crag}
        stops={[
          [0, 'text-cloud-700 dark:text-cloud-950'],
          [0.12, 'text-cloud-600 dark:text-cloud-900'],
          [0.28, 'text-ochre-200 dark:text-ochre-900'],
          [1, 'text-cloud-200 dark:text-cloud-950'],
        ]}
      />
    </>
  );
}

function TowerClips() {
  return (
    <>
      <clipPath id="about-spire-clip">
        <path d={spire} />
      </clipPath>
      <clipPath id="about-walls-clip">
        <path d={fortressWalls} />
      </clipPath>
      <clipPath id="about-rocks-clip">
        <path d={spireRocks.body} />
      </clipPath>
      <clipPath id="about-cliffs-clip">
        <path d={cliffs.body} />
      </clipPath>
      <clipPath id="about-far-clip">
        <path d={farRange} />
      </clipPath>
      <clipPath id="about-crag-clip">
        <path d={crags} />
      </clipPath>
    </>
  );
}

export function TowerDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <TowerBlooms />
        <TowerWashes />
        <TowerClips />
      </defs>
    </svg>
  );
}
