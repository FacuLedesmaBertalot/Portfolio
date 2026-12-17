import { ChevronDown } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { cx } from '@/lib/ui/cx';

const TRIGGER =
  'flex w-full cursor-pointer items-center justify-between gap-4 text-left transition-colors ' +
  'group-hover:text-link after:absolute after:-inset-1 after:rounded-md ' +
  'focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-focus';

interface CollapsibleEntryProps {
  title: string;
  meta: ReactNode;
  children: ReactNode;
}

export function CollapsibleEntry({ title, meta, children }: Readonly<CollapsibleEntryProps>) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <>
      <div className="group relative">
        <h4 className="text-xl font-semibold text-ink">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => {
              setOpen((current) => !current);
            }}
            className={TRIGGER}
          >
            {title}
            <ChevronDown
              aria-hidden="true"
              size={20}
              className={cx(
                'shrink-0 text-link transition-transform duration-200 ease-out-expo',
                open && 'rotate-180',
              )}
            />
          </button>
        </h4>
        {meta}
      </div>
      <div
        id={panelId}
        className={cx(
          'grid transition-[grid-template-rows,opacity,visibility] ease-out-expo',
          open
            ? 'visible grid-rows-[1fr] opacity-100 duration-250'
            : 'invisible grid-rows-[0fr] opacity-0 duration-200',
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </>
  );
}
