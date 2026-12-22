import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/ui/cx';
import { ruledClasses } from '@/lib/ui/fieldStyles';
import { Postcard } from '@/sections/contact/Postcard';

function SentTitle() {
  const { t } = useTranslation('contact');
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <h3
      ref={titleRef}
      tabIndex={-1}
      className="scroll-mt-24 text-2xl font-semibold text-ink outline-none"
    >
      {t('sent.title')}
    </h3>
  );
}

interface ContactSentProps {
  email: string;
  message: string;
  onAgain: () => void;
}

export function ContactSent({ email, message, onAgain }: Readonly<ContactSentProps>) {
  const { t } = useTranslation('contact');

  return (
    <div className="min-w-0 transition-opacity duration-300 [grid-area:1/1] starting:opacity-0">
      <Postcard
        heading={<SentTitle />}
        message={
          <div className={cx('mb-7', ruledClasses)}>
            <p className="line-clamp-5 whitespace-pre-line wrap-anywhere text-ink-muted sm:line-clamp-6">
              {message}
            </p>
          </div>
        }
        address={<p className="mb-7 wrap-anywhere text-ink">{t('sent.reply', { email })}</p>}
        footer={
          <Button variant="secondary" onClick={onAgain}>
            {t('sent.again')}
          </Button>
        }
      />
    </div>
  );
}
