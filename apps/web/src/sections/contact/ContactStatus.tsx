import { CircleAlert, CircleCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ContactStatus as Status } from '@/hooks/contact/useContactForm';

interface ContactStatusProps {
  status: Status;
}

export function ContactStatus({ status }: Readonly<ContactStatusProps>) {
  const { t } = useTranslation('contact');

  return (
    <>
      <div role="status">
        {status.kind === 'sent' && (
          <p className="flex items-start gap-2 text-sm text-ink">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-link" />
            {t('status.sent')}
          </p>
        )}
      </div>
      {status.kind === 'failed' && (
        <p role="alert" className="flex items-start gap-2 text-sm text-accent">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {t(`status.failure.${status.reason}`)}
        </p>
      )}
    </>
  );
}
