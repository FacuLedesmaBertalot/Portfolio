import type { ComponentProps } from 'react';
import { buttonClasses, type ButtonStyleProps } from '@/lib/ui/buttonStyles';
import { cx } from '@/lib/ui/cx';

interface ButtonLinkProps extends ComponentProps<'a'>, ButtonStyleProps {}

/** Un `<a>` con el aspecto de un botón: para navegar o descargar, no para ejecutar una acción. */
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
