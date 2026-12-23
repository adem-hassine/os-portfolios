/**
 * The desktop backdrops. `light` is the bloom the lock screen shows, so
 * unlocking lands on a matching desktop; the quick-settings flyout and the
 * desktop context menu switch between them and the choice is remembered in
 * localStorage, mirroring how the Ubuntu shell persists its own wallpaper.
 */
export const WALLPAPERS = {
  light: '/windows/wallpapers/bloom.jpg',
  dark: '/windows/wallpapers/dark.jpg',
} as const;

export type WallpaperName = keyof typeof WALLPAPERS;

/**
 * What quick settings offers: the two explicit choices plus "auto", which
 * follows the visitor's `prefers-color-scheme`.
 */
export type ThemeMode = WallpaperName | 'auto';

/** What a first-time visitor sees — the same bloom as the greeter. */
export const DEFAULT_THEME_MODE: ThemeMode = 'light';

export const WALLPAPER_STORAGE_KEY = 'windows-bg-image';

export const isThemeMode = (value: unknown): value is ThemeMode => value === 'light' || value === 'dark' || value === 'auto';

/** Turn a mode into the wallpaper actually shown; "auto" asks the OS. */
export function resolveThemeMode(mode: ThemeMode): WallpaperName {
  if (mode !== 'auto') return mode;
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
