export type SocialId = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  id: SocialId;
  href: string;
}

export const socialLinks: readonly SocialLink[] = [
  { id: 'github', href: 'https://github.com/FacuLedesmaBertalot' },
  { id: 'linkedin', href: 'https://www.linkedin.com/in/facundo-ledesma-23737b185/' },
  { id: 'email', href: 'mailto:fanelebe.contacto@gmail.com' },
];
