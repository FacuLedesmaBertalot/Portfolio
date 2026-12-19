import { CodeXml, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ButtonLink } from '@/components/ui/ButtonLink';

interface ProjectLinksProps {
  title: string;
  repoUrl: string;
  demoUrl?: string;
}

const externalLink = { target: '_blank', rel: 'noopener noreferrer' };

export function ProjectLinks({ title, repoUrl, demoUrl }: Readonly<ProjectLinksProps>) {
  const { t } = useTranslation('projects');

  return (
    <div className="pointer-events-none absolute inset-0 flex items-end justify-center gap-2 rounded-md bg-linear-to-t from-cloud-950/30 to-transparent p-3 opacity-0 transition-opacity duration-200 ease-out-expo group-focus-within/card:pointer-events-auto group-focus-within/card:opacity-100 group-hover/card:pointer-events-auto group-hover/card:opacity-100 motion-reduce:transition-none">
      {demoUrl && (
        <ButtonLink
          href={demoUrl}
          size="sm"
          aria-label={t('card.demoLabel', { title })}
          {...externalLink}
        >
          <ExternalLink size={16} aria-hidden />
          {t('card.demo')}
        </ButtonLink>
      )}
      <ButtonLink
        href={repoUrl}
        size="sm"
        variant="secondary"
        className="bg-surface hover:bg-sunken"
        aria-label={t('card.codeLabel', { title })}
        {...externalLink}
      >
        <CodeXml size={16} aria-hidden />
        {t('card.code')}
      </ButtonLink>
    </div>
  );
}
