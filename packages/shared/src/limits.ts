export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  message: { min: 10, max: 2000, links: 3 },
} as const;

export type ContactField = keyof typeof CONTACT_LIMITS;
