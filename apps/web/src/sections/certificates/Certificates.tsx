import { lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { NavSectionId } from '@/data/site/navigation';
import { cx } from '@/lib/ui/cx';
import { CertificateList } from '@/sections/certificates/CertificateList';
import { ValeVeil } from '@/sections/certificates/scene/ValeVeil';
import { VALE_STRIP, VALE_VISTA } from '@/sections/certificates/scene/valeStrip';

const ValeBackdrop = lazy(async () => ({
  default: (await import('@/sections/certificates/scene/ValeBackdrop')).ValeBackdrop,
}));

const SECTION_ID = 'certificates' satisfies NavSectionId;
const TITLE_ID = 'certificates-title';

export function Certificates() {
  const { t } = useTranslation('nav');

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={TITLE_ID}
      className={cx(
        'relative isolate scroll-mt-16 overflow-clip pt-(--vale-h) pb-16 lg:pb-24',
        VALE_STRIP,
        VALE_VISTA,
      )}
    >
      <ScenePlace id="rivendel">
        <ValeBackdrop />
      </ScenePlace>
      <ValeVeil />
      <Container>
        <SectionTitle id={TITLE_ID} className="mb-10 md:mb-14">
          {t('certificates')}
        </SectionTitle>
        <CertificateList />
      </Container>
    </section>
  );
}
