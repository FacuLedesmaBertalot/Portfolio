import type { ContactMessage } from '@portfolio/shared';

export type SendContactMail = (message: ContactMessage) => Promise<void>;

export const sendContactMail: SendContactMail = () => {
  console.warn('Correo sin configurar (M6-04): el mensaje no se envió.');
  return Promise.resolve();
};
