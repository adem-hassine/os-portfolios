import i18n, { LANGUAGE_STORAGE_KEY } from '@/i18n';

/**
 * Shell-agnostic language plumbing. Every OS shell (Ubuntu, Windows, macOS)
 * keeps its own string table but shares this: the current language, how a
 * bilingual field resolves, and how to react to a language change.
 */

export type Lang = 'en' | 'fr';
export type Bilingual<T = string> = { en: T; fr?: T };

export const getLang = (): Lang => (i18n.language && i18n.language.toLowerCase().startsWith('fr') ? 'fr' : 'en');

/** Resolve a value that may be a plain field or an `{ en, fr }` pair. */
export const pick = <T>(field: T | Bilingual<T>): T => {
  if (field && typeof field === 'object' && !Array.isArray(field) && ('en' in field || 'fr' in field)) {
    return ((field as Bilingual<T>)[getLang()] ?? (field as Bilingual<T>).en) as T;
  }
  return field as T;
};

export const setLang = (lng: string): void => {
  const next: Lang = lng === 'fr' ? 'fr' : 'en';
  void i18n.changeLanguage(next);
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  } catch {
    // Private browsing can refuse writes; the language still applies for the session.
  }
};

export const toggleLang = () => setLang(getLang() === 'fr' ? 'en' : 'fr');

export const onLanguageChanged = (handler: (lng: string) => void): (() => void) => {
  i18n.on('languageChanged', handler);
  return () => i18n.off('languageChanged', handler);
};

/**
 * Build a `t()` bound to one shell's string table. An unknown key returns
 * itself, which makes a missing translation obvious in the UI instead of
 * rendering an empty space.
 */
export const makeTranslator =
  (table: Record<string, Bilingual>) =>
  (key: string): string => {
    const entry = table[key];
    if (!entry) return key;
    return entry[getLang()] ?? entry.en;
  };
