import type { BackgroundEntry } from '@/data/about/background';
import { useLocalized } from '@/hooks/i18n/useLocalized';

type EntryDetailsProps = Pick<BackgroundEntry, 'description' | 'tasks'>;

export function EntryDetails({ description, tasks }: Readonly<EntryDetailsProps>) {
  const localize = useLocalized();

  return (
    <div className="max-w-[65ch] space-y-3 pt-3 text-ink-muted">
      {description && <p>{localize(description)}</p>}
      {tasks && (
        <ul className="list-disc space-y-2 pl-5 marker:text-link">
          {localize(tasks).map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
