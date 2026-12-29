import { useTranslation } from 'react-i18next';
import { projectCategories } from '@/data/projects/categories';
import type { ProjectFilter } from '@/lib/projects/filterProjects';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

interface ProjectFiltersProps {
  category: ProjectFilter['category'];
  onChange: (category: ProjectFilter['category']) => void;
}

const categoryOptions = ['all', ...projectCategories] as const;

const tabClasses =
  '-mb-px min-h-10 min-w-11 pointer-coarse:min-h-11 cursor-pointer whitespace-nowrap rounded-t-md border border-t-2 px-1 text-xs max-sm:font-sans ' +
  'transition-colors duration-150 focus-visible:ring-inset sm:px-4 sm:text-sm';

export function ProjectFilters({ category, onChange }: Readonly<ProjectFiltersProps>) {
  const { t } = useTranslation('projects');

  return (
    <div
      role="group"
      aria-label={t('filters.categoryLabel')}
      className="flex flex-1 justify-between sm:ml-3 sm:flex-none sm:justify-start sm:gap-1"
    >
      {categoryOptions.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={category === option}
          onClick={() => {
            onChange(option);
          }}
          className={cx(
            tabClasses,
            category === option
              ? 'border-line border-t-link border-b-surface bg-surface font-medium text-ink'
              : 'border-transparent text-ink-muted hover:text-ink',
            focusRing,
          )}
        >
          {t(`filters.category.${option}`)}
        </button>
      ))}
    </div>
  );
}
