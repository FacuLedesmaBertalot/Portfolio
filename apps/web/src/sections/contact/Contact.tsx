import { useTranslation } from 'react-i18next';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { NavSectionId } from '@/data/site/navigation';
import { cx } from '@/lib/ui/cx';
import { ContactForm } from '@/sections/contact/ContactForm';
import { ShireBackdrop, ShireVeil } from '@/sections/contact/scene/ShireBackdrop';
import { SHIRE_STRIP, SHIRE_VISTA } from '@/sections/contact/scene/shireStrip';

const SECTION_ID = 'contact' satisfies NavSectionId;
const TITLE_ID = 'contact-title';

export function Contact() {
  const { t } = useTranslation(['nav', 'contact']);

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={TITLE_ID}
      className={cx(
        'relative isolate scroll-mt-16 overflow-clip pt-(--shire-h) pb-16 lg:pb-24',
        SHIRE_STRIP,
        SHIRE_VISTA,
      )}
    >
      <ScenePlace id="shire">
        <ShireBackdrop />
      </ScenePlace>
      <ShireVeil />
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16">
        <div>
          <SectionTitle id={TITLE_ID} className="mb-6">
            {t('nav:contact')}
          </SectionTitle>
          <p className="max-w-md text-lg text-ink-muted">{t('contact:intro')}</p>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
