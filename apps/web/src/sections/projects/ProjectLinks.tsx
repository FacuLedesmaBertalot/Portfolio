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
    <div className="mt-auto flex flex-wrap gap-3 pt-2">
      {demoUrl && (
        <ButtonLink href={demoUrl} aria-label={t('card.demoLabel', { title })} {...externalLink}>
          <ExternalLink size={18} aria-hidden />
          {t('card.demo')}
        </ButtonLink>
      )}
      <ButtonLink
        href={repoUrl}
        variant="secondary"
        aria-label={t('card.codeLabel', { title })}
        {...externalLink}
      >
        <CodeXml size={18} aria-hidden />
        {t('card.code')}
      </ButtonLink>
    </div>
  );
}
