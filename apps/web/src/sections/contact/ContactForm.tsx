import { CircleAlert, LoaderCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import type { ContactFormState } from '@/hooks/contact/useContactForm';
import { cx } from '@/lib/ui/cx';
import { AddressFields, MessageField } from '@/sections/contact/ContactFields';
import { Postcard } from '@/sections/contact/Postcard';

function SubmitRow({
  status,
  isSending,
}: Readonly<Pick<ContactFormState, 'status' | 'isSending'>>) {
  const { t } = useTranslation('contact');

  return (
    <>
      <Button type="submit" disabled={isSending} className="min-w-42 shrink-0">
        {isSending && (
          <LoaderCircle
            aria-hidden="true"
            className="size-4 animate-spin [animation-duration:700ms]"
          />
        )}
        {isSending ? t('form.sending') : t('form.submit')}
      </Button>
      {status.kind === 'failed' ? (
        <p role="alert" className="flex items-start gap-2 text-sm text-accent">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {t(`failure.${status.reason}`)}
        </p>
      ) : (
        <p className="text-sm text-ink-muted">{t('form.hint')}</p>
      )}
    </>
  );
}

interface ContactFormProps {
  form: ContactFormState;
  hidden: boolean;
}

export function ContactForm({ form, hidden }: Readonly<ContactFormProps>) {
  const { t } = useTranslation('contact');
  const { register, submit, fieldError, status, isSending } = form;

  return (
    <form
      aria-label={t('form.label')}
      noValidate
      inert={hidden}
      onSubmit={(event) => {
        void submit(event);
      }}
      className={cx('min-w-0 [grid-area:1/1]', hidden && 'invisible max-sm:hidden')}
    >
      <Postcard
        heading={
          <p className="font-display text-2xl font-semibold text-balance text-ink">
            {t('greeting')}
          </p>
        }
        message={<MessageField register={register} fieldError={fieldError} />}
        address={<AddressFields register={register} fieldError={fieldError} />}
        footer={<SubmitRow status={status} isSending={isSending} />}
      />
    </form>
  );
}
