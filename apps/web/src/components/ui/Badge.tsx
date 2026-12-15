import type { ComponentProps } from 'react';
import { cx } from '@/lib/ui/cx';

export function Badge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full bg-sunken px-3 py-1 text-sm font-medium text-ink-muted',
        className,
      )}
      {...props}
    />
  );
}
