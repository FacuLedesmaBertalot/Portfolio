import type { BackgroundEntry } from '@/data/about/background';
import { BackgroundItem } from '@/sections/about/BackgroundItem';

interface BackgroundListProps {
  title: string;
  entries: readonly BackgroundEntry[];
}

export function BackgroundList({ title, entries }: Readonly<BackgroundListProps>) {
  return (
    <div>
      <h3 className="mb-4 text-2xl font-semibold text-ink">{title}</h3>
      <ul className="space-y-6">
        {entries.map((entry) => (
          <BackgroundItem key={entry.id} entry={entry} />
        ))}
      </ul>
    </div>
  );
}
