import { cx } from '@/lib/ui/cx';
import { cardReveal } from '@/sections/projects/cardReveal';

export function CardDescription({ text }: Readonly<{ text: string }>) {
  return (
    <div
      className={cx(
        'grid grid-rows-[3lh_0fr] text-sm transition-[grid-template-rows] group-focus-within/card:grid-rows-[3lh_1fr] group-hover/card:grid-rows-[3lh_1fr]',
        cardReveal,
      )}
    >
      <div className="row-span-2 min-h-0 overflow-hidden">
        <p className="line-clamp-3 text-ink-muted transition-[-webkit-line-clamp] transition-discrete delay-200 duration-0 group-focus-within/card:delay-0 group-focus-within/card:[-webkit-line-clamp:unset] group-hover/card:delay-0 group-hover/card:[-webkit-line-clamp:unset] motion-reduce:delay-0">
          {text}
        </p>
      </div>
    </div>
  );
}
