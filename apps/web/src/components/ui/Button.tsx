import type { ComponentProps } from 'react';
import { cx } from '@/lib/ui/cx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'default' | 'icon';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'border border-line-strong text-ink hover:bg-sunken',
  ghost: 'text-ink hover:bg-sunken',
};

const sizeClasses: Record<ButtonSize, string> = {
  default: 'min-h-11 px-5 py-2.5',
  icon: 'size-11',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium ' +
  'transition-[background-color,scale] duration-150 ease-out-expo active:scale-[0.97] ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ' +
  'disabled:pointer-events-none disabled:opacity-50';

interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = 'primary',
  size = 'default',
  type = 'button',
  className,
  ...props
}: Readonly<ButtonProps>) {
  return (
    <button
      type={type}
      className={cx(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    />
  );
}
