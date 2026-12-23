import profile from '../config/profile';
import socialsConfig from '@shared-config/socials.json';
import type { IconName } from '../_shared/icons';
import { L } from '../_shared/l10n';

const S: Record<string, string> = (socialsConfig as any).socialLinks ?? {};

const stripProtocol = (url: string): string => url.replace(/^https?:\/\//, '');

export interface ContactRowDef {
  icon: IconName;
  label: string;
  value: string;
  href: string;
}

const ROWS: ContactRowDef[] = [
  {
    icon: 'mail',
    label: L('Email', 'Email'),
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: 'linkedin_brand',
    label: 'LinkedIn',
    value: S.linkedin ? stripProtocol(S.linkedin) : '',
    href: S.linkedin || '',
  },
  {
    icon: 'github_brand',
    label: 'GitHub',
    value: S.github ? stripProtocol(S.github) : '',
    href: S.github || '',
  },
  {
    icon: 'pin',
    label: L('Location', 'Localisation'),
    value: profile.location,
    href: '',
  },
  {
    icon: 'circle_help',
    label: L('Availability', 'Disponibilité'),
    value: L('Open to remote opportunities', 'Ouvert aux opportunités à distance'),
    href: '',
  },
];

export const CONTACT_ROWS: ContactRowDef[] = ROWS.filter(r => r.value);
