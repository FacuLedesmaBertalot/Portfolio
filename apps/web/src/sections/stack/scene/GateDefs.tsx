import { Bloom, Wash } from '@/components/scene/SvgGradients';
import { NEAR_WASH } from '@/lib/scene/blackGate/crags';
import { hills, PASS_WASH, plain } from '@/lib/scene/blackGate/pass';

function GateBlooms() {
  return (
    <>
      <Bloom
        id="stack-murk-ash"
        className="text-cloud-400 dark:text-cloud-700"
        core={0.6}
        hold={0.5}
      />
      <Bloom
        id="stack-murk-ember"
        className="text-amber-300 dark:text-amber-800"
        core={0.45}
        hold={0.5}
      />
      <Bloom id="stack-mist" className="text-cloud-50 dark:text-cloud-800" core={0.75} />
      <Bloom
        id="stack-cloud-lit"
        className="text-cloud-100 dark:text-cloud-800"
        core={0.9}
        hold={0.72}
      />
      <Bloom
        id="stack-cloud-shade"
        className="text-cloud-300 dark:text-cloud-900"
        core={0.8}
        hold={0.66}
      />
    </>
  );
}

function GateWashes() {
  return (
    <>
      <Wash
        id="stack-hills"
        span={PASS_WASH.hills}
        stops={[
          [0, 'text-cloud-300 dark:text-cloud-800'],
          [0.12, 'text-cloud-200 dark:text-cloud-900'],
          [0.3, 'text-ochre-100 dark:text-cloud-950'],
        ]}
      />
      <Wash
        id="stack-plain"
        span={PASS_WASH.plain}
        stops={[
          [0, 'text-ochre-100 dark:text-cloud-800'],
          [0.25, 'text-cloud-200 dark:text-cloud-900'],
          [0.6, 'text-ochre-200 dark:text-cloud-950'],
        ]}
      />
      <Wash
        id="stack-near"
        span={NEAR_WASH}
        stops={[
          [0, 'text-cloud-700 dark:text-cloud-950'],
          [1, 'text-ochre-200 dark:text-cloud-950'],
        ]}
      />
    </>
  );
}

export function GateDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <GateBlooms />
        <GateWashes />
        <clipPath id="stack-hills-clip">
          <path d={hills} />
        </clipPath>
        <clipPath id="stack-plain-clip">
          <path d={plain} />
        </clipPath>
      </defs>
    </svg>
  );
}
