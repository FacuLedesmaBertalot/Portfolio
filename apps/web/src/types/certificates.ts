import type { Localized } from '@portfolio/shared';
import type { SkillId } from '@/data/stack/skills';

export interface CertificateImage {
  kind: 'image';
  src: string;
  width: number;
  height: number;
  thumb: string;
  alt: Localized<string>;
}

export interface CertificatePdf {
  kind: 'pdf';
  src: string;
}

export type CertificateFile = CertificateImage | CertificatePdf;

export interface Certificate {
  id: string;
  title: Localized<string>;
  issuer: string;
  date: `${number}-${number}`;
  credentialUrl?: string;
  file: CertificateFile;
  skills: readonly SkillId[];
}
