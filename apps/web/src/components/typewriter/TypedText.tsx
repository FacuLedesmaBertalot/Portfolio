import { cx } from '@/lib/ui/cx';
import type { CaretMode } from '@/lib/typewriter/typing';

interface TypedTextProps {
  text: string;
  typed: string;
  tail?: string;
  caret?: CaretMode;
}

function Caret({ blink }: Readonly<{ blink: boolean }>) {
  return (
    <span className="relative">
      <span
        className={cx(
          'absolute bottom-[0.06em] left-[0.06em] h-[0.95em] w-[0.07em] rounded-sm bg-accent',
          blink && 'animate-caret',
        )}
      />
    </span>
  );
}

export function TypedText({ text, typed, tail, caret }: Readonly<TypedTextProps>) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {typed}
        {caret && <Caret blink={caret === 'blink'} />}
        {tail ?? <span className="invisible">{text.slice(typed.length)}</span>}
      </span>
    </>
  );
}
