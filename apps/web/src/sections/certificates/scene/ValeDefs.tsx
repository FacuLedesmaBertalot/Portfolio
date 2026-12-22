import { Bloom, Wash } from '@/components/scene/SvgGradients';
import {
  farWall,
  gorgeSide,
  greatWall,
  hillside,
  nearLeft,
  nearRight,
} from '@/lib/scene/rivendel/cliffs';

const MIST = 'text-cloud-50 dark:text-cloud-700';
const ROCK = 'text-cloud-300 dark:text-cloud-800';
const PALE_ROCK = 'text-cloud-200 dark:text-cloud-700';

function ValeBlooms() {
  return (
    <>
      <Bloom id="certificates-murk-ash" className="text-cloud-50 dark:text-cloud-800" core={0.8} />
      <Bloom
        id="certificates-murk-ember"
        className="text-ochre-100 dark:text-cloud-700"
        core={0.75}
      />
      <Bloom id="certificates-mist" className={MIST} core={0.85} />
      <Bloom
        id="certificates-cloud-lit"
        className="text-cloud-50 dark:text-cloud-800"
        core={0.8}
        hold={0.72}
      />
      <Bloom
        id="certificates-cloud-shade"
        className="text-cloud-200 dark:text-cloud-900"
        core={0.8}
        hold={0.66}
      />
      <Bloom id="certificates-hearth" className="text-ochre-200 dark:text-ochre-300" core={0.5} />
    </>
  );
}

function ValeWashes() {
  return (
    <>
      <Wash
        id="certificates-far"
        span={farWall.wash}
        stops={[
          [0, 'text-sky-200 dark:text-cloud-800'],
          [0.4, 'text-sky-100 dark:text-cloud-800'],
          [1, MIST],
        ]}
      />
      <Wash
        id="certificates-wall"
        span={greatWall.wash}
        stops={[
          [0, 'text-cloud-400 dark:text-cloud-900'],
          [0.5, ROCK],
          [1, PALE_ROCK],
        ]}
      />
      <Wash
        id="certificates-hill"
        span={hillside.wash}
        stops={[
          [0, 'text-ochre-300 dark:text-ochre-900'],
          [0.3, 'text-ochre-200 dark:text-ochre-900'],
          [0.46, ROCK],
          [0.8, PALE_ROCK],
          [1, 'text-cloud-100 dark:text-cloud-700'],
        ]}
      />
      <Wash
        id="certificates-gorge"
        span={gorgeSide.wash}
        stops={[
          [0, 'text-ochre-300 dark:text-cloud-800'],
          [0.4, ROCK],
          [1, PALE_ROCK],
        ]}
      />
      <Wash
        id="certificates-abyss"
        span={[1005, 1130]}
        stops={[
          [0, MIST, 0],
          [1, MIST],
        ]}
      />
      <Wash
        id="certificates-near"
        span={[0, 1040]}
        stops={[
          [0, 'text-cloud-500 dark:text-cloud-900'],
          [1, 'text-cloud-600 dark:text-cloud-950'],
        ]}
      />
    </>
  );
}

const CLIPS = [
  ['wall', greatWall.body],
  ['far', farWall.body],
  ['hill', hillside.body],
  ['near-left', nearLeft.body],
  ['near-right', nearRight.body],
] as const;

export function ValeDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <ValeBlooms />
        <ValeWashes />
        {CLIPS.map(([name, body]) => (
          <clipPath key={name} id={`certificates-${name}-clip`}>
            <path d={body} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}
