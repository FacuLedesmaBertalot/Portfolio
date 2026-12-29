import type { ContactField } from '@portfolio/shared';
import { useTranslation } from 'react-i18next';
import { FormField } from '@/components/ui/FormField';
import type { ContactFormState } from '@/hooks/contact/useContactForm';
import { cx } from '@/lib/ui/cx';
import { fieldClasses, ruledClasses } from '@/lib/ui/fieldStyles';

type ContactFieldsProps = Pick<ContactFormState, 'register' | 'fieldError'>;

const address = [
  { name: 'name', type: 'text' },
  { name: 'email', type: 'email' },
] as const satisfies readonly { name: ContactField; type: string }[];

export function MessageField({ register, fieldError }: Readonly<ContactFieldsProps>) {
  const { t } = useTranslation('contact');

  return (
    <FormField id="contact-message" label={t('form.message')} error={fieldError('message')}>
      {(aria) => (
        <textarea
          {...aria}
          {...register('message')}
          required
          data-lenis-prevent=""
          className={cx(fieldClasses, ruledClasses)}
        />
      )}
    </FormField>
  );
}

export function AddressFields({ register, fieldError }: Readonly<ContactFieldsProps>) {
  const { t } = useTranslation('contact');

  return (
    <>
      {address.map(({ name, type }) => (
        <FormField
          key={name}
          id={`contact-${name}`}
          label={t(`form.${name}`)}
          error={fieldError(name)}
        >
          {(aria) => (
            <input
              {...aria}
              {...register(name)}
              type={type}
              autoComplete={name}
              required
              className={cx(fieldClasses, 'h-11 sm:pointer-fine:h-9')}
            />
          )}
        </FormField>
      ))}
      <div aria-hidden="true" className="absolute -left-2500 size-0 overflow-hidden">
        <input {...register('website')} type="text" tabIndex={-1} autoComplete="off" />
      </div>
    </>
  );
}
