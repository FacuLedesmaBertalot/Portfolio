import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { useCertificateList } from '@/hooks/certificates/useCertificateList';
import { useHeldHeight } from '@/hooks/certificates/useHeldHeight';
import { useRevealedFocus } from '@/hooks/certificates/useRevealedFocus';
import { ALL_ISSUERS } from '@/lib/certificates/certificateList';
import { CertificateFilters } from '@/sections/certificates/CertificateFilters';
import { CertificateRow } from '@/sections/certificates/CertificateRow';

export function CertificateList() {
  const { t } = useTranslation('certificates');
  const { issuer, issuers, visible, shown, total, selectIssuer, showMore } = useCertificateList();
  const listRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const holdHeight = useHeldHeight(frameRef);
  const focusFrom = useRevealedFocus(listRef, shown);
  const status =
    issuer === ALL_ISSUERS
      ? t('status.all', { count: total, shown })
      : t('status.issuer', { count: total, shown, issuer });

  const changeIssuer = (next: string) => {
    holdHeight();
    selectIssuer(next);
  };

  return (
    <div ref={frameRef}>
      <div className="max-w-2xl rounded-lg bg-surface shadow-raised">
        <div className="border-b border-line px-4 py-3">
          <CertificateFilters issuers={issuers} issuer={issuer} onChange={changeIssuer} />
          <p aria-live="polite" className="sr-only">
            {status}
          </p>
        </div>
        <ul ref={listRef} className="divide-y divide-line py-1 pr-2 pl-4">
          {visible.map((certificate) => (
            <li key={certificate.id} tabIndex={-1} data-certificate="" className="py-2">
              <CertificateRow certificate={certificate} />
            </li>
          ))}
        </ul>
        {shown < total && (
          <div className="border-t border-line px-4 py-3">
            <Button
              variant="secondary"
              onClick={() => {
                focusFrom(shown);
                showMore();
              }}
            >
              {t('more')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
