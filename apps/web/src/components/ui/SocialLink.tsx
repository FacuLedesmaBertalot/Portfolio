import { Mail } from 'lucide-react';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import type { SocialId, SocialLink as SocialLinkData } from '@/data/site/social';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

const icons: Record<SocialId, ComponentType<{ size: number; 'aria-hidden': true }>> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: Mail,
};

const linkClasses = cx(
  'grid size-11 place-items-center rounded-md text-ink-muted transition-colors duration-150 ' +
    'hover:bg-sunken hover:text-ink',
  focusRing,
);

/** Link con ícono a un perfil o al email. El nombre accesible sale de `social.<id>`. */
export function SocialLink({ id, href }: Readonly<SocialLinkData>) {
  const { t } = useTranslation();
  const Icon = icons[id];

  return (
    <a
      href={href}
      aria-label={t(`social.${id}`)}
      className={linkClasses}
      {...(id === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
    >
      <Icon size={20} aria-hidden />
    </a>
  );
}
