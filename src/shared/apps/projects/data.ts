import type { IconName } from '../_shared/icons';
import { L } from '../_shared/l10n';

export type ProjectColor = 'purple' | 'green' | 'blue' | 'orange' | 'red';

export const PROJECT_COLORS: Record<ProjectColor, string> = {
  purple: '#2a1758',
  green: '#14532d',
  blue: '#1e3a5f',
  orange: '#7c2d12',
  red: '#7f1d1d',
};

export const PROJECT_ICONS: Record<ProjectColor, IconName> = {
  purple: 'code',
  green: 'api',
  blue: 'chart',
  orange: 'dashboard',
  red: 'server',
};

export const resolveHeroColor = (color: string | undefined): string =>
  PROJECT_COLORS[(color as ProjectColor) ?? 'blue'] ?? PROJECT_COLORS.blue;

export const resolveIcon = (color: string | undefined): IconName =>
  PROJECT_ICONS[(color as ProjectColor) ?? 'blue'] ?? PROJECT_ICONS.blue;

export interface CategoryDef {
  id: string;
  label: () => string;
}

export const CATEGORIES: CategoryDef[] = [
  { id: 'all', label: () => L('All', 'Tous') },
  { id: 'WEB', label: () => L('Web Apps', 'Apps Web') },
  { id: 'API', label: () => L('APIs', 'APIs') },
  { id: 'DEVOPS', label: () => L('DevOps', 'DevOps') },
  { id: 'DASHBOARD', label: () => L('Dashboards', 'Tableaux de bord') },
];
