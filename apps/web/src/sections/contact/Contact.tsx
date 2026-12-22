import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { NavSectionId } from '@/data/site/navigation';
import { ContactForm } from '@/sections/contact/ContactForm';

const SECTION_ID = 'contact' satisfies NavSectionId;
const TITLE_ID = 'contact-title';

export function Contact() {
  const { t } = useTranslation(['nav', 'contact']);

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={TITLE_ID}
      className="relative isolate scroll-mt-16 py-16 lg:py-24"
    >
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
