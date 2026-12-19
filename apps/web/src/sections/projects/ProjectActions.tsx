import { CodeXml, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ButtonLink } from '@/components/ui/ButtonLink';
import type { ButtonSize } from '@/lib/ui/buttonStyles';

interface ProjectActionsProps {
  title: string;
  repoUrl: string;
  demoUrl?: string;
  size?: ButtonSize;
}

const externalLink = { target: '_blank', rel: 'noopener noreferrer' };

export function ProjectActions({ title, repoUrl, demoUrl, size }: Readonly<ProjectActionsProps>) {
  const { t } = useTranslation('projects');

  return (
    <>
      {demoUrl && (
        <ButtonLink
          href={demoUrl}
          size={size}
          aria-label={t('card.demoLabel', { title })}
          {...externalLink}
        >
          <ExternalLink size={16} aria-hidden />
          {t('card.demo')}
        </ButtonLink>
      )}
      <ButtonLink
        href={repoUrl}
        size={size}
        variant="secondary"
        className="bg-surface hover:bg-sunken"
        aria-label={t('card.codeLabel', { title })}
        {...externalLink}
      >
        <CodeXml size={16} aria-hidden />
        {t('card.code')}
      </ButtonLink>
    </>
  );
}
