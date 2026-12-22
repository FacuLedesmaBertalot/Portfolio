import { useLanguage } from '@/hooks/i18n/useLanguage';
import { formatDayMonth } from '@/lib/format/dayMonth';
import { cx } from '@/lib/ui/cx';
import { RoundDoor } from '@/sections/contact/scene/ShireHome';

const PERFORATED =
  '[mask-image:radial-gradient(circle_at_center,transparent_2px,#000_2.5px)] [mask-position:-4px_-4px] [mask-size:8px_8px]';

function Postmark() {
  const language = useLanguage();

  return (
    <svg
      viewBox="0 0 150 80"
      className="absolute top-2 -left-15 w-32 -rotate-12 text-accent transition-[scale,opacity] delay-100 duration-300 ease-out-expo starting:scale-140 starting:opacity-0"
    >
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="40" cy="40" r="35" />
        <circle cx="40" cy="40" r="28" strokeWidth="1" />
        <path d="M80 22q9 -7 18 0t18 0t18 0M82 34q9 -7 18 0t18 0t18 0M82 46q9 -7 18 0t18 0t18 0M80 58q9 -7 18 0t18 0t18 0" />
      </g>
      <text
        x="40"
        y="45"
        textAnchor="middle"
        fill="currentColor"
        className="font-display text-[13px] font-semibold"
      >
        {formatDayMonth(new Date(), language)}
      </text>
    </svg>
  );
}

export function PostcardStamp({ postmarked }: Readonly<{ postmarked: boolean }>) {
  return (
    <div aria-hidden="true" className="relative h-20 w-16">
      <div className={cx('absolute inset-0 bg-ochre-200', PERFORATED)} />
      <svg
        viewBox="1020 470 340 440"
        className="absolute inset-1.25 h-17.5 w-13.5 bg-moss-300 dark:bg-moss-700"
      >
        <path
          d="M990 431H1390V590Q1190 410 990 650Z"
          className="fill-sky-200 dark:fill-cloud-800"
        />
        <path d="M990 836H1390V949H990Z" className="fill-ochre-300 dark:fill-ochre-800" />
        <RoundDoor />
      </svg>
      {postmarked && <Postmark />}
    </div>
  );
}
