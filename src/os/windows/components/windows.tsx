import { onLanguageChanged } from '@/os/windows/config/i18n';
import { setLocked } from '@/os/windows/config/lock';
import { resolveThemeMode, WALLPAPERS } from '@/os/windows/config/wallpapers';
import { WINDOWS_ROUTES } from '@/os/windows/routes';
import { useWindowsStore } from '@/os/windows/store';
import { useCallback, useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { BootScreen, useBootScreen } from './screen/boot-screen';
import Desktop from './screen/desktop';

interface WindowsProps {
  initialApp?: string;
  onAppChange: (id: string | null) => void;
}

/**
 * Root of the Windows 11 portfolio shell. Owns the wallpaper choice and
 * re-renders the desktop on language change, so every app window picks up the
 * new strings — the same contract the Ubuntu shell uses.
 */
export default function Windows({ initialApp, onAppChange }: WindowsProps) {
  const mode = useWindowsStore(s => s.themeMode);
  const brightness = useWindowsStore(s => s.brightness);
  const restoreThemeMode = useWindowsStore(s => s.restoreThemeMode);
  const navigate = useNavigate();
  // Shown when an unlocked session is opened directly (no login page first).
  const booting = useBootScreen();

  const [, forceUpdate] = useReducer(x => x + 1, 0);

  useEffect(() => {
    restoreThemeMode();

    const offLang = onLanguageChanged(() => forceUpdate());
    return () => {
      if (offLang) offLang();
    };
    // Runs once: restoring persisted state, not subscribing to the store.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Locking hands over to the login page (`/windows/login`).
  const lock = useCallback(() => {
    setLocked(true);
    navigate(WINDOWS_ROUTES.LOGIN);
  }, [navigate]);

  // "auto" tracks the OS preference, so the resolved wallpaper has to be
  // recomputed when that preference changes under us.
  useEffect(() => {
    if (mode !== 'auto' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => forceUpdate();
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [mode]);

  const wallpaper = resolveThemeMode(mode);

  return (
    <div className="relative h-screen w-screen overflow-hidden" id="windows-screen">
      <Desktop
        initialApp={initialApp}
        onAppChange={onAppChange}
        wallpaper={WALLPAPERS[wallpaper]}
        onLock={lock}
        isLight={wallpaper === 'light'}
      />

      {/* Brightness dimmer — over the whole desktop, and click-through. */}
      {brightness < 100 && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[9990] bg-black" style={{ opacity: (100 - brightness) / 100 }} />
      )}

      <BootScreen visible={booting} />
    </div>
  );
}
