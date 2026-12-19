import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';

export function ProjectDetails({ stack }: Readonly<{ stack: readonly string[] }>) {
  const { t } = useTranslation('projects');

  return (
    <div className="-mt-4 grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-200 ease-out-expo group-focus-within/card:grid-rows-[1fr] group-focus-within/card:opacity-100 group-focus-within/card:duration-250 group-hover/card:grid-rows-[1fr] group-hover/card:opacity-100 group-hover/card:duration-250 motion-reduce:transition-none">
      <div className="min-h-0 overflow-hidden">
        <ul aria-label={t('card.stackLabel')} className="flex flex-wrap gap-1.5 pt-4">
          {stack.map((technology) => (
            <li key={technology} className="flex">
              <Badge size="sm">{technology}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
