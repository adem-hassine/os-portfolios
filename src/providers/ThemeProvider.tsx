import { useStore } from '@/stores';
import type { ThemeMode } from '@/stores/slices/system';
import { useEffect, type ReactNode } from 'react';

export type { ThemeMode } from '@/stores/slices/system';

/**
 * ThemeProvider keeps the app theme in sync with the user's system
 * `prefers-color-scheme` setting whenever the selected mode is "system".
 *
 * The selected mode itself, its DOM application, and persistence are owned
 * by the zustand system slice, so the provider stays intentionally thin.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useStore(s => s.theme);
  const syncWithSystemPreference = useStore(s => s.syncWithSystemPreference);

  useEffect(() => {
    if (theme !== 'system' || typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => syncWithSystemPreference();
    handler();
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [theme, syncWithSystemPreference]);

  return <>{children}</>;
}

interface UseThemeReturn {
  theme: ThemeMode;
  resolvedTheme: 'light' | 'dark';
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

export function useTheme(): UseThemeReturn {
  const theme = useStore(s => s.theme);
  const dark = useStore(s => s.dark);
  const setTheme = useStore(s => s.setTheme);
  const toggleTheme = useStore(s => s.toggleDark);
  return {
    theme,
    resolvedTheme: dark ? 'dark' : 'light',
    setTheme,
    toggleTheme,
  };
}
