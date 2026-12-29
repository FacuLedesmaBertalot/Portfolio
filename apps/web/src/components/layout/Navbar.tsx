import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DownloadCvButton } from '@/components/cv/DownloadCvButton';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { NavLinks } from '@/components/layout/NavLinks';
import { SectionLink } from '@/components/layout/SectionLink';
import { LanguageSwitcher } from '@/components/toggles/LanguageSwitcher';
import { ThemeToggle } from '@/components/toggles/ThemeToggle';
import { navSections } from '@/data/site/navigation';
import { useActiveSection } from '@/hooks/layout/useActiveSection';
import { useMobileMenu } from '@/hooks/layout/useMobileMenu';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

const MENU_ID = 'mobile-menu';

export function Navbar() {
  const { t } = useTranslation();
  const { t: tNav } = useTranslation('nav');
  const activeId = useActiveSection(navSections);
  const { open, toggle, close, buttonRef } = useMobileMenu();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <SectionLink
          section="top"
          className={cx(
            'inline-flex min-h-11 items-center rounded-md font-display text-xl font-semibold text-ink',
            focusRing,
          )}
        >
          {t('brand')}
        </SectionLink>

        <nav aria-label={tNav('label')} className="hidden lg:block">
          <NavLinks layout="bar" activeId={activeId} />
        </nav>

        <div className="flex items-center gap-1">
          <DownloadCvButton variant="icon" className="max-lg:hidden" />
          <LanguageSwitcher className="max-lg:hidden" />
          <ThemeToggle />
          <Button
            ref={buttonRef}
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? tNav('closeMenu') : tNav('openMenu')}
            onClick={toggle}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </Button>
        </div>
      </Container>

      {open && (
        <nav id={MENU_ID} aria-label={tNav('label')} className="border-t border-line lg:hidden">
          <Container className="py-3">
            <NavLinks layout="stack" activeId={activeId} onNavigate={close} />
            <div className="mt-2 flex items-center gap-2 border-t border-line pt-3">
              <DownloadCvButton variant="outline" onNavigate={close} />
              <LanguageSwitcher />
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
