import type { Crown } from '@/lib/scene/foliage/crowns';
import { backCrowns, frontCrowns, type CrownTone } from '@/lib/scene/rivendel/groves';
import type { Pines } from '@/lib/scene/rivendel/trees';
import { CROWN, CROWN_INK, PINE } from '@/sections/certificates/scene/valeTones';

interface PineGroveProps {
  pines: Pines;
  tone: keyof typeof PINE;
}

export function PineGrove({ pines, tone }: Readonly<PineGroveProps>) {
  return (
    <g>
      <path d={pines.body} className={PINE[tone].body} />
      <path d={pines.shade} className={PINE[tone].shade} />
    </g>
  );
}

function Crowns({ crowns }: Readonly<{ crowns: readonly Crown<CrownTone>[] }>) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {crowns.map(({ key, tone, body, shade, light, trunk }) => (
        <g key={key}>
          <path
            d={trunk}
            fill="none"
            strokeWidth="2.4"
            className="stroke-ochre-900 dark:stroke-cloud-950"
          />
          <path d={body} fill="none" strokeWidth="1.8" className={CROWN_INK} />
          <path d={body} className={CROWN[tone].body} />
          <path d={shade} className={CROWN[tone].shade} />
          <path d={light} className={CROWN[tone].light} />
        </g>
      ))}
    </g>
  );
}

export const BackCrowns = () => <Crowns crowns={backCrowns} />;
export const FrontCrowns = () => <Crowns crowns={frontCrowns} />;
