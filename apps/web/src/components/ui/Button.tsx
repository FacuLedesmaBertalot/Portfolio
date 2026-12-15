import type { ComponentProps } from 'react';
import { buttonClasses, type ButtonStyleProps } from '@/lib/ui/buttonStyles';
import { cx } from '@/lib/ui/cx';

interface ButtonProps extends ComponentProps<'button'>, ButtonStyleProps {}

export function Button({
  variant,
  size,
  type = 'button',
  className,
  ...props
}: Readonly<ButtonProps>) {
  return (
    <button type={type} className={cx(buttonClasses({ variant, size }), className)} {...props} />
  );
}
