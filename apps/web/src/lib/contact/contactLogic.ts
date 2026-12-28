import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema } from '@portfolio/shared';

export { sendContact } from '@/lib/contact/sendContact';
export const contactResolver = zodResolver(contactSchema);
