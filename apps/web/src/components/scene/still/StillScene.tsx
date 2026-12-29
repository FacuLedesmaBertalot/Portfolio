import type { StillFit } from '@/data/scene/places';
import { useDocumentTheme } from '@/hooks/layout/useDocumentTheme';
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
  priority?: boolean;
}

const base = 'pointer-events-none absolute inset-x-0 top-0 -z-10 w-full object-cover';

function PriorityStill({ section, fit }: Readonly<Omit<StillSceneProps, 'priority'>>) {
  const theme = useDocumentTheme();

  return (
    <img
      src={`/scenes/${section}-${theme}.webp`}
      alt=""
      data-still={section}
      fetchPriority="high"
      className={cx(base, fitClasses[fit])}
    />
  );
}

export function StillScene({ section, fit, priority = false }: Readonly<StillSceneProps>) {
  if (priority) return <PriorityStill section={section} fit={fit} />;

  return (
    <>
      {themes.map(({ theme, visibility }) => (
        <img
          key={theme}
          src={`/scenes/${section}-${theme}.webp`}
          alt=""
          data-still={section}
          loading="lazy"
          decoding="async"
          className={cx(base, fitClasses[fit], visibility)}
        />
      ))}
    </>
  );
}
