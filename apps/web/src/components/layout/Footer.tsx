import { Mail } from 'lucide-react';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { Container } from '@/components/ui/Container';
import { socialLinks, type SocialId } from '@/data/site/social';

const icons: Record<SocialId, ComponentType<{ size: number; 'aria-hidden': true }>> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: Mail,
};

const linkClasses =
  'grid size-11 place-items-center rounded-md text-ink-muted transition-colors duration-150 ' +
  'hover:bg-sunken hover:text-ink focus-visible:outline-none focus-visible:ring-2 ' +
  'focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-center text-sm text-ink-muted sm:text-left">
          {t('footer.rights', { year: new Date().getFullYear() })}
        </p>
        <ul className="flex items-center gap-1">
          {socialLinks.map(({ id, href }) => {
            const Icon = icons[id];
            return (
              <li key={id}>
                <a
                  href={href}
                  aria-label={t(`footer.${id}`)}
                  className={linkClasses}
                  {...(id === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <Icon size={20} aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </footer>
  );
}
