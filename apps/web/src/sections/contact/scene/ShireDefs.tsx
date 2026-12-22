import { Bloom, Wash, type Stop } from '@/components/scene/SvgGradients';
import { bank, hill, terrace } from '@/lib/scene/shire/hill';
import { blueDowns, horizon, roundHill, valley } from '@/lib/scene/shire/land';
import { annex, front } from '@/lib/scene/shire/smial';

const DEEP = 'dark:text-moss-900';
const LOW = 'dark:text-moss-800';

const WASHES: readonly (readonly [string, readonly [number, number], readonly Stop[]])[] = [
  [
    'horizon',
    horizon.wash,
    [
      [0, 'text-sky-200 dark:text-cloud-700'],
      [1, 'text-cloud-200 dark:text-cloud-700'],
    ],
  ],
  [
    'blue',
    blueDowns.wash,
    [
      [
        0,
        'text-[color-mix(in_oklab,var(--color-sky-300)_45%,var(--color-moss-400))] dark:text-cloud-800',
      ],
      [1, 'text-moss-200 dark:text-cloud-700'],
    ],
  ],
  [
    'round',
    roundHill.wash,
    [
      [0, `text-moss-400 ${LOW}`],
      [0.5, `text-moss-300 ${LOW}`],
      [1, 'text-moss-200 dark:text-moss-700'],
    ],
  ],
  [
    'valley',
    valley.wash,
    [
      [0, `text-moss-300 ${LOW}`],
      [0.5, `text-moss-400 ${LOW}`],
      [1, `text-moss-500 ${DEEP}`],
    ],
  ],
  [
    'hill',
    hill.wash,
    [
      [0, 'text-moss-300 dark:text-moss-700'],
      [0.45, `text-moss-400 ${LOW}`],
      [1, `text-moss-500 ${DEEP}`],
    ],
  ],
  [
    'bank',
    [600, 1060],
    [
      [0, `text-moss-300 ${LOW}`],
      [0.5, `text-moss-500 ${LOW}`],
      [1, `text-moss-600 ${DEEP}`],
    ],
  ],
  [
    'terrace',
    [826, 1080],
    [
      [0, 'text-ochre-400 dark:text-cloud-900'],
      [1, 'text-ochre-400 dark:text-cloud-900'],
    ],
  ],
];

const CLIPS = [
  ['round', roundHill.body],
  ['valley', valley.body],
  ['hill', hill.body],
  ['bank', bank.body],
  ['terrace', terrace],
  ['front', front.body],
  ['annex', annex.body],
] as const;

function ShireBlooms() {
  return (
    <>
      <Bloom id="contact-murk-ash" className="text-cloud-50 dark:text-cloud-800" core={0.85} />
      <Bloom id="contact-murk-ember" className="text-cloud-300 dark:text-cloud-900" core={0.7} />
      <Bloom
        id="contact-cloud-lit"
        className="text-cloud-50 dark:text-cloud-700"
        core={0.85}
        hold={0.7}
      />
      <Bloom
        id="contact-cloud-shade"
        className="text-cloud-300 dark:text-cloud-900"
        core={0.6}
        hold={0.66}
      />
      <Bloom id="contact-smoke" className="text-ochre-100 dark:text-cloud-400" core={1} />
      <Bloom id="contact-hearth" className="text-ochre-200 dark:text-ochre-300" core={0.5} />
    </>
  );
}

export function ShireDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <ShireBlooms />
        {WASHES.map(([name, span, stops]) => (
          <Wash key={name} id={`contact-${name}`} span={span} stops={stops} />
        ))}
        {CLIPS.map(([name, body]) => (
          <clipPath key={name} id={`contact-${name}-clip`}>
            <path d={body} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}
