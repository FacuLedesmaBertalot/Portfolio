import { Loader2, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormField';
import { useContactForm } from '@/hooks/contact/useContactForm';
import { fieldClasses } from '@/lib/ui/fieldStyles';
import { ContactStatus } from '@/sections/contact/ContactStatus';

export function ContactForm() {
  const { t } = useTranslation('contact');
  const { register, submit, fieldError, status, isSending } = useContactForm();

  return (
    <form
      aria-label={t('form.label')}
      noValidate
      onSubmit={(event) => {
        void submit(event);
      }}
      className="flex flex-col gap-5 rounded-lg bg-surface p-6 shadow-raised md:p-8"
    >
      <FormField id="contact-name" label={t('form.name')} error={fieldError('name')}>
        {(aria) => (
          <input
            {...aria}
            {...register('name')}
            type="text"
            autoComplete="name"
            required
            className={fieldClasses}
          />
        )}
      </FormField>
      <FormField id="contact-email" label={t('form.email')} error={fieldError('email')}>
        {(aria) => (
          <input
            {...aria}
            {...register('email')}
            type="email"
            autoComplete="email"
            required
            className={fieldClasses}
          />
        )}
      </FormField>
      <FormField id="contact-message" label={t('form.message')} error={fieldError('message')}>
        {(aria) => (
          <textarea
            {...aria}
            {...register('message')}
            rows={6}
            required
            className={`${fieldClasses} resize-y`}
          />
        )}
      </FormField>
      <div aria-hidden="true" className="absolute -left-2500 h-0 w-0 overflow-hidden">
        <input {...register('website')} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Button type="submit" disabled={isSending} className="self-start">
        {isSending ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <Send aria-hidden="true" className="size-4" />
        )}
        {isSending ? t('form.sending') : t('form.submit')}
      </Button>
      <ContactStatus status={status} />
    </form>
  );
}
