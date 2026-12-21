import type { Certificate } from '@/types/certificates';

export const ALL_ISSUERS = 'all';

export function sortByNewest(certificates: readonly Certificate[]): Certificate[] {
  return [...certificates].sort((a, b) => b.date.localeCompare(a.date));
}

export function listIssuers(certificates: readonly Certificate[]): string[] {
  return [...new Set(certificates.map(({ issuer }) => issuer))];
}

export function filterByIssuer(certificates: readonly Certificate[], issuer: string) {
  if (issuer === ALL_ISSUERS) return certificates;
  return certificates.filter((certificate) => certificate.issuer === issuer);
}
