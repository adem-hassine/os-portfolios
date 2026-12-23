import { enterFullScreen, exitFullScreen } from '@/utils';
import type { StateCreator } from 'zustand';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'app-theme';
const DEFAULT_THEME: ThemeMode = 'dark';

const readStoredTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
  } catch {
    /* ignore */
  }
  return DEFAULT_THEME;
};

const getSystemPreference = (): ResolvedTheme => {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const resolveTheme = (mode: ThemeMode): ResolvedTheme => (mode === 'system' ? getSystemPreference() : mode);

const applyThemeToDOM = (resolved: ResolvedTheme): void => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (resolved === 'dark') {
    root.classList.add('dark');
    root.setAttribute('data-theme', 'dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.setAttribute('data-theme', 'light');
    root.style.colorScheme = 'light';
  }
};

const persistTheme = (mode: ThemeMode): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    /* ignore */
  }
};

export interface SystemSlice {
  theme: ThemeMode;
  dark: boolean;
  volume: number;
  brightness: number;
  fullscreen: boolean;
  wifi: boolean;
  setTheme: (mode: ThemeMode) => void;
  toggleDark: () => void;
  syncWithSystemPreference: () => void;
  toggleFullScreen: (v: boolean) => void;
  setVolume: (v: number) => void;
  setBrightness: (v: number) => void;
  toggleWifi: () => void;
}

const initialTheme = readStoredTheme();
const initialResolved = resolveTheme(initialTheme);
applyThemeToDOM(initialResolved);

export const createSystemSlice: StateCreator<SystemSlice> = set => ({
  theme: initialTheme,
  dark: initialResolved === 'dark',
  volume: 100,
  brightness: 80,
  fullscreen: false,
  wifi: true,
  setTheme: mode =>
    set(() => {
      persistTheme(mode);
      const resolved = resolveTheme(mode);
      applyThemeToDOM(resolved);
      return { theme: mode, dark: resolved === 'dark' };
    }),
  toggleDark: () =>
    set(state => {
      const nextMode: ThemeMode = state.dark ? 'light' : 'dark';
      persistTheme(nextMode);
      applyThemeToDOM(nextMode);
      return { theme: nextMode, dark: nextMode === 'dark' };
    }),
  syncWithSystemPreference: () =>
    set(state => {
      if (state.theme !== 'system') return state;
      const resolved = getSystemPreference();
      applyThemeToDOM(resolved);
      return { dark: resolved === 'dark' };
    }),
  toggleFullScreen: v =>
    set(() => {
      v ? enterFullScreen() : exitFullScreen();
      return { fullscreen: v };
    }),
  setVolume: v => set(() => ({ volume: v })),
  setBrightness: v => set(() => ({ brightness: v })),
  toggleWifi: () => set(state => ({ wifi: !state.wifi })),
});
