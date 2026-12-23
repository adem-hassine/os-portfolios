import profile from '../config/profile';
import socialsConfig from '@shared-config/socials.json';
import type { IconName } from '../_shared/icons';
import { L } from '../_shared/l10n';

const S: Record<string, string> = (socialsConfig as any).socialLinks ?? {};

export interface NavItem {
  id: string;
  label: () => string;
  icon: IconName;
}

export const SIDEBAR_NAV: NavItem[] = [
  { id: 'hero', label: () => L('About', 'À propos'), icon: 'user' },
  { id: 'projects', label: () => L('Portfolio', 'Portfolio'), icon: 'briefcase' },
  { id: 'services', label: () => L('Tools', 'Outils'), icon: 'wrench' },
  { id: 'faq', label: () => 'FAQ', icon: 'help' },
];

export interface ContactLink {
  key: string;
  label: () => string;
  icon: IconName;
  href: string;
}

const LINKS: ContactLink[] = [
  { key: 'hire', label: () => L('Hire me', 'Recrutez-moi'), icon: 'mail', href: S.upwork || `mailto:${profile.email}` },
  { key: 'connect', label: () => L('Connect', 'Connecter'), icon: 'link', href: S.linkedin },
  { key: 'code', label: () => L('View code', 'Voir le code'), icon: 'code', href: (profile as any).codeRepoUrl || S.github },
  { key: 'profile', label: () => L('Check profile', 'Voir le profil'), icon: 'external', href: S.malt || S.linkedin },
  { key: 'message', label: () => L('Send message', 'Envoyer un message'), icon: 'chat', href: S.whatsapp },
  { key: 'email', label: () => L('Email me', 'Écrivez-moi'), icon: 'send', href: `mailto:${profile.email}` },
];

export const CONTACT_LINKS: ContactLink[] = LINKS.filter(c => c.href);
