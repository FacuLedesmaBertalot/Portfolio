export type SocialId = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  id: SocialId;
  href: string;
}

export const contactEmail = 'fanelebe.contacto@gmail.com';
export const emailHref = `mailto:${contactEmail}`;
export const linkedinHref = 'https://www.linkedin.com/in/facundo-ledesma-23737b185/';

export const socialLinks: readonly SocialLink[] = [
  { id: 'github', href: 'https://github.com/FacuLedesmaBertalot' },
  { id: 'linkedin', href: linkedinHref },
  { id: 'email', href: emailHref },
];
