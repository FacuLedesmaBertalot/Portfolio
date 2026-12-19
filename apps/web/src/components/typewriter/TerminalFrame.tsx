import type { ComponentProps, ReactNode } from 'react';
import { cx } from '@/lib/ui/cx';

interface TerminalFrameProps extends ComponentProps<'div'> {
  title: string;
  tabs?: ReactNode;
}

export function TerminalFrame({
  title,
  tabs,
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
        className={cx(
          'flex items-center gap-2 border-b border-line bg-sunken',
          tabs ? 'px-2 pt-2 sm:px-4' : 'px-4 py-2',
        )}
      >
        <span aria-hidden="true" className={cx('gap-2', tabs ? 'hidden pb-2 sm:flex' : 'flex')}>
          <span className="size-2.5 rounded-full bg-accent" />
          <span className="size-2.5 rounded-full bg-primary" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        {tabs}
        <span
          aria-hidden="true"
          className={cx('text-xs text-ink-muted', tabs ? 'ml-auto hidden pb-2 lg:block' : 'ml-2')}
        >
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}
