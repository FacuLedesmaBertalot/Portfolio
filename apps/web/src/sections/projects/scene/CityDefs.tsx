import { Bloom, Wash } from '@/components/scene/SvgGradients';
import { farRange, foothills, mindolluin } from '@/lib/scene/minasTirith/mountain';
import { field, meadow, PELENNOR_WASH } from '@/lib/scene/minasTirith/pelennor';

function CityBlooms() {
  return (
    <>
      <Bloom id="projects-murk-ash" className="text-sky-200 dark:text-cloud-800" core={0.7} />
      <Bloom id="projects-murk-ember" className="text-ochre-100 dark:text-sky-900" core={0.8} />
      <Bloom id="projects-mist" className="text-cloud-50 dark:text-cloud-800" core={0.85} />
      <Bloom
        id="projects-cloud-lit"
        className="text-cloud-50 dark:text-cloud-800"
        core={0.8}
        hold={0.72}
      />
      <Bloom
        id="projects-cloud-shade"
        className="text-cloud-200 dark:text-cloud-900"
        core={0.8}
        hold={0.66}
      />
    </>
  );
}

const DRY_GRASS = 'text-ochre-200 dark:text-cloud-900';
const SHADE = 'text-cloud-500 dark:text-cloud-950';

function RockWashes() {
  return (
    <>
      <Wash
        id="projects-far"
        span={farRange.wash}
        stops={[
          [0, 'text-sky-200 dark:text-cloud-800'],
          [0.3, 'text-sky-100 dark:text-cloud-900'],
          [0.5, 'text-cloud-50 dark:text-cloud-950'],
        ]}
      />
      <Wash
        id="projects-rock"
        span={mindolluin.wash}
        stops={[
          [0, 'text-cloud-300 dark:text-cloud-700'],
          [0.3, 'text-cloud-300 dark:text-cloud-800'],
          [0.52, 'text-cloud-200 dark:text-cloud-900'],
          [0.62, DRY_GRASS],
        ]}
      />
      <Wash
        id="projects-foot"
        span={foothills.wash}
        stops={[
          [0, 'text-cloud-300 dark:text-cloud-800'],
          [0.2, 'text-cloud-200 dark:text-cloud-800'],
          [0.4, DRY_GRASS],
        ]}
      />
      <Wash
        id="projects-far-shade"
        span={farRange.wash}
        stops={[
          [0, 'text-sky-300 dark:text-cloud-950', 0.45],
          [0.26, 'text-sky-300 dark:text-cloud-950', 0],
        ]}
      />
      <Wash
        id="projects-rock-shade"
        span={mindolluin.wash}
        stops={[
          [0, SHADE, 0.6],
          [0.2, SHADE, 0.5],
          [0.42, SHADE, 0],
        ]}
      />
      <Wash
        id="projects-foot-shade"
        span={foothills.wash}
        stops={[
          [0, SHADE, 0.5],
          [0.3, SHADE, 0],
        ]}
      />
    </>
  );
}

function LandWashes() {
  return (
    <>
      <Wash
        id="projects-field"
        span={PELENNOR_WASH.field}
        stops={[
          [0, 'text-ochre-100 dark:text-cloud-800'],
          [0.32, DRY_GRASS],
          [0.7, 'text-ochre-300 dark:text-cloud-950'],
        ]}
      />
      <Wash
        id="projects-meadow"
        span={PELENNOR_WASH.meadow}
        stops={[
          [0, 'text-ochre-300 dark:text-ochre-900'],
          [0.5, 'text-ochre-400 dark:text-cloud-900'],
          [1, 'text-ochre-400 dark:text-cloud-950'],
        ]}
      />
    </>
  );
}

export function CityDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <CityBlooms />
        <RockWashes />
        <LandWashes />
        <clipPath id="projects-rock-clip">
          <path d={mindolluin.body} />
        </clipPath>
        <clipPath id="projects-foot-clip">
          <path d={foothills.body} />
        </clipPath>
        <clipPath id="projects-field-clip">
          <path d={field} />
        </clipPath>
        <clipPath id="projects-meadow-clip">
          <path d={meadow} />
        </clipPath>
      </defs>
    </svg>
  );
}
