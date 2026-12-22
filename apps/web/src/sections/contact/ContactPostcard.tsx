import { useContactForm } from '@/hooks/contact/useContactForm';
import { ContactForm } from '@/sections/contact/ContactForm';
import { ContactLinks } from '@/sections/contact/ContactLinks';
import { ContactSent } from '@/sections/contact/ContactSent';
import { PostcardStamp } from '@/sections/contact/PostcardStamp';

export function ContactPostcard() {
  const form = useContactForm();
  const { status, writeAgain } = form;
  const sent = status.kind === 'sent';

  return (
    <div className="relative grid max-w-xl rounded-sm bg-surface p-5 shadow-raised">
      <div className="absolute top-5 right-5">
        <PostcardStamp postmarked={sent} />
      </div>
      <ContactForm form={form} hidden={sent} />
      {sent && <ContactSent email={status.email} message={status.message} onAgain={writeAgain} />}
      <ContactLinks />
    </div>
  );
}
