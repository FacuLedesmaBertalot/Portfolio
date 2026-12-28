import { ExternalLink } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { formatYearMonth, parseYearMonth } from '@/lib/format/yearMonth';
import { skillName } from '@/lib/stack/skillName';
import { CertificateThumbnail } from '@/sections/certificates/CertificateThumbnail';
import type { Certificate } from '@/types/certificates';

const CertificateViewer = lazy(async () => ({
  default: (await import('@/sections/certificates/CertificateViewer')).CertificateViewer,
}));

interface CertificateRowProps {
  certificate: Certificate;
}

export function CertificateRow({ certificate }: Readonly<CertificateRowProps>) {
  const { t } = useTranslation('certificates');
  const language = useLanguage();
  const title = useLocalized()(certificate.title);
  const [viewing, setViewing] = useState(false);
  const { issuer, date, file, skills, credentialUrl } = certificate;

  return (
    <article className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
      <CertificateThumbnail
        file={file}
        label={t('row.view', { title })}
        onOpen={() => {
          setViewing(true);
        }}
      />
      <div className="min-w-0 flex-[1_1_8rem]">
        <h3 className="text-sm leading-snug font-semibold text-pretty wrap-anywhere text-ink sm:text-base">
          {title}
        </h3>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm">
          <span className="font-medium text-ink">{issuer}</span>
          <time dateTime={date} className="text-ink-muted">
            {formatYearMonth(parseYearMonth(date), language)}
          </time>
          {skills.length > 0 && (
            <ul aria-label={t('row.skillsLabel')} className="hidden flex-wrap gap-1 sm:flex">
              {skills.map((id) => (
                <li key={id} className="flex">
                  <Badge size="sm">{skillName(id)}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {credentialUrl && (
        <ButtonLink
          href={credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="icon"
          title={t('row.credential')}
          aria-label={t('row.credentialLabel', { title })}
          className="shrink-0"
        >
          <ExternalLink size={18} aria-hidden />
        </ButtonLink>
      )}
      {viewing && (
        <Suspense fallback={null}>
          <CertificateViewer
            certificate={certificate}
            onClose={() => {
              setViewing(false);
            }}
          />
        </Suspense>
      )}
    </article>
  );
}
