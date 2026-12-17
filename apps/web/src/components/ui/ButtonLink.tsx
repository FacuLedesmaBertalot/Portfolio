import type { ComponentProps } from 'react';
import { buttonClasses, type ButtonStyleProps } from '@/lib/ui/buttonStyles';
import { cx } from '@/lib/ui/cx';

interface ButtonLinkProps extends ComponentProps<'a'>, ButtonStyleProps {}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: Readonly<ButtonLinkProps>) {
  return (
    <a className={cx(buttonClasses({ variant, size }), className)} {...props}>
      {children}
    </a>
  );
}
