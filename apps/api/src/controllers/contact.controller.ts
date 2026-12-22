import { contactSchema } from '@portfolio/shared';
import type { RequestHandler } from 'express';
import type { SendContactMail } from '../services/mail.service.js';

const contactMessage = contactSchema.omit({ website: true });

export function createContactController(sendMail: SendContactMail): RequestHandler {
  return async (req, res) => {
    await sendMail(contactMessage.parse(req.body));
    res.json({ ok: true });
  };
}
