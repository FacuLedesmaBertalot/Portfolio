import type { ComponentProps } from 'react';
import { cx } from '@/lib/cx';

export function SectionTitle({ className, children, ...props }: ComponentProps<'h2'>) {
  return (
    <h2 className={cx('text-4xl font-semibold text-ink', className)} {...props}>
      {children}
    </h2>
  );
}
