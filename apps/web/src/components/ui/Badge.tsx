import type { ComponentProps } from 'react';
import { cx } from '@/lib/ui/cx';

const sizeClasses = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
};

interface BadgeProps extends ComponentProps<'span'> {
  size?: keyof typeof sizeClasses;
}

export function Badge({ size = 'md', className, ...props }: Readonly<BadgeProps>) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full bg-sunken font-medium text-ink-muted',
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
