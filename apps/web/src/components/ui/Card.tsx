import type { ComponentProps } from 'react';
import { cx } from '@/lib/ui/cx';

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cx('rounded-lg border border-line bg-surface p-6', className)} {...props} />
  );
}
