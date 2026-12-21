import type { ComponentProps } from 'react';
import { Link, useMatch } from 'react-router';

interface SectionLinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  section: string;
}

export function SectionLink({ section, children, ...props }: Readonly<SectionLinkProps>) {
  const onHome = useMatch('/') !== null;

  if (onHome) {
    return (
      <a href={`#${section}`} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={section === 'top' ? '/' : `/#${section}`} {...props}>
      {children}
    </Link>
  );
}
