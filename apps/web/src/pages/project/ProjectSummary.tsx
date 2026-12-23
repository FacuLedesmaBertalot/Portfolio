import { useLocalized } from '@/hooks/i18n/useLocalized';
import type { Project } from '@/types/projects';

type ProjectSummaryProps = Pick<Project, 'title' | 'description'>;

export function ProjectSummary({ title, description }: Readonly<ProjectSummaryProps>) {
  const localized = useLocalized();

  return (
    <header className="space-y-4">
      <h1 className="text-4xl font-semibold text-balance text-ink">{localized(title)}</h1>
      <p className="max-w-[65ch] text-lg text-ink-muted">{localized(description)}</p>
    </header>
  );
}
