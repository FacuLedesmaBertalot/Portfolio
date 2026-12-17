import type { BackgroundEntry } from '@/data/about/background';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { CollapsibleEntry } from '@/sections/about/CollapsibleEntry';
import { EntryDetails } from '@/sections/about/EntryDetails';
import { EntryMeta } from '@/sections/about/EntryMeta';

export function BackgroundItem({ entry }: Readonly<{ entry: BackgroundEntry }>) {
  const localize = useLocalized();
  const { title, organization, start, end, description, tasks } = entry;
  const meta = <EntryMeta organization={organization} start={start} end={end} />;

  return (
    <li className="border-t border-line pt-4">
      {description || tasks ? (
        <CollapsibleEntry title={localize(title)} meta={meta}>
          <EntryDetails description={description} tasks={tasks} />
        </CollapsibleEntry>
      ) : (
        <>
          <h4 className="text-xl font-semibold text-ink">{localize(title)}</h4>
          {meta}
        </>
      )}
    </li>
  );
}
