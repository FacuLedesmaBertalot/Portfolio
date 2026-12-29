import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Badge } from '@/components/ui/Badge';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { homeMemory } from '@/lib/projects/homeMemory';
import { projectPath } from '@/lib/routing/languagePaths';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';
import { cardReveal } from '@/sections/projects/cardReveal';

interface ProjectDetailsProps {
  slug: string;
  title: string;
  stack: readonly string[];
}

export function ProjectDetails({ slug, title, stack }: Readonly<ProjectDetailsProps>) {
  const { t } = useTranslation('projects');
  const language = useLanguage();

  return (
    <div
      className={cx(
        '-mt-4 grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] group-focus-within/card:grid-rows-[1fr] group-focus-within/card:opacity-100 group-hover/card:grid-rows-[1fr] group-hover/card:opacity-100',
        cardReveal,
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <ul aria-label={t('card.stackLabel')} className="flex flex-wrap gap-1.5 pt-4">
          {stack.map((technology) => (
            <li key={technology} className="flex">
              <Badge size="sm">{technology}</Badge>
            </li>
          ))}
        </ul>
        <Link
          to={projectPath(language, slug)}
          state={{ fromHome: language }}
          aria-label={t('detail.viewLabel', { title })}
          onClick={() => {
            homeMemory.scrollY = window.scrollY;
          }}
          className={cx(
            'mt-2 inline-flex min-h-9 pointer-coarse:min-h-11 items-center rounded-md text-sm font-medium text-accent underline underline-offset-4 dark:text-flame-500',
            focusRing,
          )}
        >
          {t('detail.view')}
        </Link>
      </div>
    </div>
  );
}
