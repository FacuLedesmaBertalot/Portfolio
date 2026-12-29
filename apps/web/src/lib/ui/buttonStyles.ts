import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'soft' | 'ghost';
export type ButtonSize = 'default' | 'sm' | 'icon';

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  accent: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'border border-line-strong text-ink hover:bg-sunken',
  soft: 'border border-line-strong bg-surface/60 text-ink backdrop-blur-sm hover:bg-surface',
  ghost: 'text-ink hover:bg-sunken',
};

const sizeClasses: Record<ButtonSize, string> = {
  default: 'min-h-11 px-5 py-2.5',
  sm: 'min-h-9 pointer-coarse:min-h-11 px-3 py-1.5 text-sm',
  icon: 'size-11',
};

const baseClasses = cx(
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-medium ' +
    'transition-[background-color,scale] duration-150 ease-out-expo active:scale-[0.97] ' +
    'disabled:pointer-events-none disabled:opacity-50',
  focusRing,
);

export function buttonClasses({ variant = 'primary', size = 'default' }: ButtonStyleProps): string {
  return cx(baseClasses, variantClasses[variant], sizeClasses[size]);
}
