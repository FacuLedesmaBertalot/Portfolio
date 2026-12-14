import type { ComponentProps } from 'react'
import { cx } from '@/lib/cx'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'border border-line-strong text-ink hover:bg-sunken',
  ghost: 'text-ink hover:bg-sunken',
}

const baseClasses =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 font-medium ' +
  'transition-[background-color,scale] duration-150 ease-out-expo active:scale-[0.97] ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ' +
  'disabled:pointer-events-none disabled:opacity-50'

interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant
}

export function Button({
  variant = 'primary',
  type = 'button',
  className,
  ...props
}: Readonly<ButtonProps>) {
  return (
    <button
      type={type}
      className={cx(baseClasses, variantClasses[variant], className)}
      {...props}
    />
  )
}
