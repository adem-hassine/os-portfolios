import { pick } from '../config/i18n';

export const L = (en: string, fr: string): string => pick({ en, fr }) as string;

export const techChips = (input: unknown): string[] => {
  if (Array.isArray(input)) return input.filter(Boolean).map(String);
  if (typeof input === 'string') return input.split(',').map(s => s.trim()).filter(Boolean);
  return [];
};
