import { useTranslation } from 'react-i18next';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import type { TopicText } from '@/lib/projects/filledTopics';

interface ProjectTopicsProps {
  slug: string;
  topics: readonly TopicText[];
}

export function ProjectTopics({ slug, topics }: Readonly<ProjectTopicsProps>) {
  const { t } = useTranslation('projects');
  const localized = useLocalized();

  if (topics.length === 0) return null;

  return (
    <div className="space-y-8">
      {topics.map(({ topic, text }) => {
        const headingId = `project-${slug}-${topic}`;
        return (
          <section key={topic} aria-labelledby={headingId} className="space-y-2">
            <h2 id={headingId} className="text-2xl font-semibold text-ink">
              {t(`detail.topics.${topic}`)}
            </h2>
            <p className="max-w-[65ch] text-ink-muted">{localized(text)}</p>
          </section>
        );
      })}
    </div>
  );
}
