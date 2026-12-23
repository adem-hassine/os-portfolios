import certifications from '@shared-config/certifications.json';

export interface CertificationData {
  id: number;
  title: { en: string; fr: string };
  description: { en: string; fr: string };
  badge: string;
  link?: string;
}

/**
 * Certifications shown on both desktops. Single source of truth:
 * `shared-config/certifications.json` (also read by the Ubuntu desktop).
 */
export const certificationData: CertificationData[] = certifications;
