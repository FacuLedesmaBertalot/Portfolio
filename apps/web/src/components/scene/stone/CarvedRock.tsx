import { PEN, STONE } from '@/components/scene/stone/stoneTones';
import type { Rubble } from '@/lib/scene/stone/rubble';

export interface RockTones {
  lit: string;
  mid: string;
  dark: string;
  groove: string;
  light: string;
  edge: string;
}

const BLACK_STONE: RockTones = {
  lit: STONE.lit,
  mid: STONE.mid,
  dark: STONE.dark,
  groove: PEN.groove,
  light: PEN.light,
  edge: PEN.edge,
};

interface CarvedRockProps {
  rock: Rubble;
  clip: string;
  tones?: RockTones;
}

export function CarvedRock({ rock, clip, tones = BLACK_STONE }: Readonly<CarvedRockProps>) {
  return (
    <g>
      <path d={rock.body} className={tones.mid} />
      <g clipPath={`url(#${clip})`}>
        <path d={rock.mid} className={tones.mid} />
        <path d={rock.dark} className={tones.dark} />
        <path d={rock.lit} className={tones.lit} />
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d={rock.seams} strokeWidth="1" className={tones.groove} />
          <path d={rock.lights} strokeWidth="0.6" className={tones.light} />
        </g>
      </g>
      <path d={rock.body} fill="none" strokeWidth="1.1" className={tones.edge} />
    </g>
  );
}
