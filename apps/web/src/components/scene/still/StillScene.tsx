import type { StillFit } from '@/data/scene/places';
import { cx } from '@/lib/ui/cx';

const stripFade =
  'object-top mask-[linear-gradient(to_bottom,transparent,black_1rem,black_calc(100%-3rem),transparent)]';

const fitClasses: Record<StillFit, string> = {
  band: 'h-(--band-h) object-bottom mask-[linear-gradient(to_bottom,transparent,black_2rem,black_calc(100%-3rem),transparent)]',
  strip: cx('h-[clamp(20rem,100vw,34rem)]', stripFade),
  tall: cx('h-[clamp(26rem,125vw,40rem)]', stripFade),
};

const themes = [
  { theme: 'light', visibility: 'dark:hidden' },
  { theme: 'dark', visibility: 'hidden dark:block' },
] as const;

interface StillSceneProps {
  section: string;
  fit: StillFit;
}

export function StillScene({ section, fit }: Readonly<StillSceneProps>) {
  return themes.map(({ theme, visibility }) => (
    <img
      key={theme}
      src={`/scenes/${section}-${theme}.webp`}
      alt=""
      data-still={section}
      loading="lazy"
      decoding="async"
      className={cx(
        'pointer-events-none absolute inset-x-0 top-0 -z-10 w-full object-cover',
        fitClasses[fit],
        visibility,
      )}
    />
  ));
}
