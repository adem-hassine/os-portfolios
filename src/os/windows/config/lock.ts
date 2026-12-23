import { WALLPAPERS } from './wallpapers';

/**
 * The lock screen backdrop — the same bloom the desktop uses by default, so
 * unlocking doesn't cut to a different image.
 */
export const LOCK_WALLPAPER = WALLPAPERS.light;

export const LOCK_STORAGE_KEY = 'windows-screen-locked';

/** Locked on the first visit, then whatever the last session left behind. */
export const isLocked = (): boolean => {
  try {
    return localStorage.getItem(LOCK_STORAGE_KEY) !== 'false';
  } catch {
    // Storage blocked (private mode): always start at the login page.
    return true;
  }
};

export const setLocked = (locked: boolean): void => {
  try {
    localStorage.setItem(LOCK_STORAGE_KEY, String(locked));
  } catch {
    // Storage blocked: the state just won't survive a reload.
  }
};
