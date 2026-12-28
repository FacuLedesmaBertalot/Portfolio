import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from '@/components/ui/Modal';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { formatYearMonth, parseYearMonth } from '@/lib/format/yearMonth';
import type { Certificate, CertificateFile } from '@/types/certificates';

interface CertificateViewerProps {
  certificate: Certificate;
  onClose: () => void;
}

const mediaHeight = 'max-h-[calc(100svh-8.5rem)]';

function CertificateMedia({ file, title }: Readonly<{ file: CertificateFile; title: string }>) {
  const { t } = useTranslation('certificates');
  const localized = useLocalized();

  if (file.kind === 'image') {
    return (
      <img
        src={file.src}
        width={file.width}
        height={file.height}
        alt={localized(file.alt)}
        decoding="async"
        className={`mx-auto block w-full object-contain ${mediaHeight}`}
      />
    );
  }
  return (
    <div className="flex flex-col gap-2 p-2">
      <iframe src={file.src} title={title} className="h-[calc(100svh-12rem)] w-full" />
      <a
        href={file.src}
        target="_blank"
        rel="noopener noreferrer"
        className="self-start text-sm font-medium text-link underline underline-offset-4"
      >
        {t('viewer.openPdf')}
      </a>
    </div>
  );
}

export function CertificateViewer({ certificate, onClose }: Readonly<CertificateViewerProps>) {
  const language = useLanguage();
  const title = useLocalized()(certificate.title);
  const titleId = useId();
  const { issuer, date, file } = certificate;

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <header className="shrink-0 border-b border-line py-3 pr-14 pl-4">
        <h2 id={titleId} className="text-base leading-snug font-semibold text-pretty text-ink">
          {title}
        </h2>
        <p className="mt-0.5 flex flex-wrap gap-x-2.5 text-sm">
          <span className="font-medium text-ink">{issuer}</span>
          <time dateTime={date} className="text-ink-muted">
            {formatYearMonth(parseYearMonth(date), language)}
          </time>
        </p>
      </header>
      <div className="min-h-0 flex-1 overflow-auto bg-sunken">
        <CertificateMedia file={file} title={title} />
      </div>
    </Modal>
  );
}
