import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BootScreen, useBootScreen } from './components/screen/boot-screen';
import LockScreen from './components/screen/lock-screen';
import { onLanguageChanged } from './config/i18n';
import { setLocked } from './config/lock';
import { resolveThemeMode, WALLPAPERS } from './config/wallpapers';
import { WINDOWS_ROUTES } from './routes';
import { useWindowsStore } from './store';
import './windows.css';

/** Matches the lock screen's slide-up transition. */
const UNLOCK_ANIMATION_MS = 500;

/** Where to go after signing in, set when a locked page redirects here. */
export interface LoginState {
  from?: string;
}

const isLoginState = (state: unknown): state is LoginState =>
  typeof state === 'object' && state !== null && typeof (state as LoginState).from === 'string';

/**
 * The Windows login page (`/windows/login`), the counterpart to macOS's
 * `/macos/login`. The BIOS enters through `/windows/boot`; signing in slides the lock screen
 * away over the desktop wallpaper, then opens the desktop — or the page that
 * redirected here while the session was locked.
 */
export default function WindowsLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const isBootRoute = location.pathname === WINDOWS_ROUTES.BOOT;
  const mode = useWindowsStore(s => s.themeMode);
  const restoreThemeMode = useWindowsStore(s => s.restoreThemeMode);
  const booting = useBootScreen(isBootRoute);
  const [unlocking, setUnlocking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [, forceUpdate] = useReducer(x => x + 1, 0);

  useEffect(() => {
    restoreThemeMode();
    const offLang = onLanguageChanged(() => forceUpdate());
    return () => {
      offLang();
      clearTimeout(timer.current);
    };
  }, [restoreThemeMode]);

  useEffect(() => {
    if (isBootRoute && !booting) navigate(WINDOWS_ROUTES.LOGIN, { replace: true });
  }, [booting, isBootRoute, navigate]);

  const unlock = useCallback(() => {
    // Clicks and keys during boot must not sign in behind the boot screen.
    if (booting || timer.current) return;
    setLocked(false);
    setUnlocking(true);
    const target = isLoginState(location.state) && location.state.from ? location.state.from : WINDOWS_ROUTES.DESKTOP;
    timer.current = setTimeout(() => navigate(target, { replace: true }), UNLOCK_ANIMATION_MS);
  }, [booting, location.state, navigate]);

  return (
    <div className="relative h-screen w-screen overflow-hidden" id="windows-screen">
      {/* The desktop wallpaper, revealed as the lock screen slides away. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${WALLPAPERS[resolveThemeMode(mode)]})` }}
      />
      <LockScreen isLocked={!unlocking} unlock={unlock} />
      <BootScreen visible={booting} />
    </div>
  );
}
