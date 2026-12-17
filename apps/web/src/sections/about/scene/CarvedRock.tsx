import type { Rubble } from '@/lib/scene/baradDur/rubble';
import { PEN, STONE } from '@/sections/about/scene/towerTones';

interface CarvedRockProps {
  rock: Rubble;
  clip: string;
}

export function CarvedRock({ rock, clip }: Readonly<CarvedRockProps>) {
  return (
    <g>
      <path d={rock.body} className={STONE.mid} />
      <g clipPath={`url(#${clip})`}>
        <path d={rock.mid} className={STONE.mid} />
        <path d={rock.dark} className={STONE.dark} />
        <path d={rock.lit} className={STONE.lit} />
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d={rock.seams} strokeWidth="1" className={PEN.groove} />
          <path d={rock.lights} strokeWidth="0.6" className={PEN.light} />
        </g>
      </g>
      <path d={rock.body} fill="none" strokeWidth="1.1" className={PEN.edge} />
    </g>
  );
}
