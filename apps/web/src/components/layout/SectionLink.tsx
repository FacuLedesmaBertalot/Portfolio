import type { ComponentProps } from 'react';
import { Link, useMatch } from 'react-router';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { homePath } from '@/lib/routing/languagePaths';

interface SectionLinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  section: string;
}

export function SectionLink({ section, children, ...props }: Readonly<SectionLinkProps>) {
  const language = useLanguage();
  const onHome = useMatch('/:lang') !== null;

  if (onHome) {
    return (
      <a href={`#${section}`} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={homePath(language, section === 'top' ? undefined : section)} {...props}>
      {children}
    </Link>
  );
}
