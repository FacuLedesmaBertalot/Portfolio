import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

export const fieldClasses = cx(
  'block w-full rounded-md border border-line-strong bg-canvas px-3.5 py-2.5 text-base text-ink ' +
    'transition-colors duration-150 aria-invalid:border-accent',
  focusRing,
);
