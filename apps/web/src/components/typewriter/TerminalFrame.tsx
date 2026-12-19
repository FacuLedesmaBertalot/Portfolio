import type { ComponentProps } from 'react';
import { cx } from '@/lib/ui/cx';

interface TerminalFrameProps extends ComponentProps<'div'> {
  title: string;
}

export function TerminalFrame({
  title,
  className,
  children,
  ...props
}: Readonly<TerminalFrameProps>) {
  return (
    <div
      className={cx(
        'overflow-hidden rounded-lg border border-line bg-surface font-mono text-sm',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-2 border-b border-line bg-sunken px-4 py-2"
      >
        <span className="size-2.5 rounded-full bg-accent" />
        <span className="size-2.5 rounded-full bg-primary" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-2 text-xs text-ink-muted">{title}</span>
      </div>
      {children}
    </div>
  );
}
