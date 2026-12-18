import { useTranslation } from 'react-i18next';
import { DownloadCvButton } from '@/components/cv/DownloadCvButton';
import { Container } from '@/components/ui/Container';
import { SocialLink } from '@/components/ui/SocialLink';
import { socialLinks } from '@/data/site/social';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-line bg-canvas">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
        <p className="text-center text-sm text-ink-muted md:text-left">
          {t('footer.rights', { year: new Date().getFullYear() })}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <DownloadCvButton variant="secondary" />
          <ul className="flex items-center gap-1">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <SocialLink {...link} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
