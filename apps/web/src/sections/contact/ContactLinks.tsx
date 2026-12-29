import { Check, Copy } from 'lucide-react';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { FaLinkedinIn } from 'react-icons/fa6';
import { Button } from '@/components/ui/Button';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { contactEmail, emailHref, linkedinHref } from '@/data/site/social';
import { useCopyText } from '@/hooks/ui/useCopyText';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

function CopyNotice({ status }: Readonly<Pick<ReturnType<typeof useCopyText>, 'status'>>) {
  const { t } = useTranslation('contact');

  return (
    <p role="status" className={status === 'failed' ? 'basis-full text-sm text-accent' : 'sr-only'}>
      {status === 'copied' && t('links.copiedStatus')}
      {status === 'failed' && t('links.copyFailed')}
    </p>
  );
}

export function ContactLinks() {
  const { t } = useTranslation(['contact', 'common']);
  const emailRef = useRef<HTMLAnchorElement>(null);
  const { status, copy } = useCopyText(contactEmail);
  const copied = status === 'copied';
  const CopyIcon = copied ? Check : Copy;

  const copyEmail = async () => {
    const done = await copy();
    if (!done && emailRef.current) getSelection()?.selectAllChildren(emailRef.current);
  };

  return (
    <div
      role="group"
      aria-label={t('links.label')}
      className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-3"
    >
      <a
        ref={emailRef}
        href={emailHref}
        className={cx(
          'mr-auto inline-flex min-h-11 items-center rounded-md text-sm font-medium text-link underline underline-offset-4 max-sm:basis-full sm:pointer-fine:min-h-9',
          focusRing,
        )}
      >
        {contactEmail}
      </a>
      <Button
        variant="ghost"
        size="sm"
        className="min-w-34 max-sm:-ml-3 max-sm:min-h-11"
        onClick={() => {
          void copyEmail();
        }}
      >
        <CopyIcon aria-hidden="true" className="size-4" />
        {t(copied ? 'links.copied' : 'links.copy')}
      </Button>
      <ButtonLink
        variant="ghost"
        size="sm"
        href={linkedinHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('links.linkedin')}
        className="max-sm:min-h-11 sm:-mr-3"
      >
        <FaLinkedinIn aria-hidden="true" className="size-4" />
        {t('common:social.linkedin')}
      </ButtonLink>
      <CopyNotice status={status} />
    </div>
  );
}
