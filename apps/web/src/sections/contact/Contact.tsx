import { lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { NavSectionId } from '@/data/site/navigation';
import { cx } from '@/lib/ui/cx';
import { ContactPostcard } from '@/sections/contact/ContactPostcard';
import { ShireVeil } from '@/sections/contact/scene/ShireVeil';
import { SHIRE_STRIP, SHIRE_VISTA } from '@/sections/contact/scene/shireStrip';

const ShireBackdrop = lazy(async () => ({
  default: (await import('@/sections/contact/scene/ShireBackdrop')).ShireBackdrop,
}));

const SECTION_ID = 'contact' satisfies NavSectionId;
const TITLE_ID = 'contact-title';

export function Contact() {
  const { t } = useTranslation('nav');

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
      <Container>
        <SectionTitle id={TITLE_ID} className="mb-8">
          {t('contact')}
        </SectionTitle>
        <ContactPostcard />
      </Container>
    </section>
  );
}
