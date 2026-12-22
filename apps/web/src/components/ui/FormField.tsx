import { CircleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

interface FieldAria {
  id: string;
  'aria-invalid': boolean;
  'aria-describedby': string | undefined;
}

interface FormFieldProps {
  id: string;
  label: string;
  error: string | undefined;
  children: (aria: FieldAria) => ReactNode;
}

export function FormField({ id, label, error, children }: Readonly<FormFieldProps>) {
  const errorId = `${id}-error`;

  return (
    <div className="group/field min-w-0">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-ink-muted transition-colors duration-150 group-focus-within/field:text-ink"
      >
        {label}
      </label>
      {children({
        id,
        'aria-invalid': error !== undefined,
        'aria-describedby': error === undefined ? undefined : errorId,
      })}
      <div className="min-h-7 pt-1">
        {error !== undefined && (
          <p id={errorId} className="flex items-start gap-1.5 text-sm text-accent">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
