import { isBootState } from '@/router/os-registry';
import { ROUTES } from '@/routes';
import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { WindowProvider } from './providers/WindowContext';
import { MACOS_ROUTES } from './routes';

export interface MacOutletContext {
  error: boolean;
  setError: (error: boolean) => void;
  setLogin: () => void;
  shutMac: () => void;
  sleepMac: () => void;
  restartMac: () => void;
  restart: boolean;
  sleep: boolean;
  booting: boolean;
  setBooting: () => void;
  handleError: () => void;
}

/**
 * Session state for the macOS screens (boot → login → desktop). It lives here,
 * not in the root layout, so the core knows nothing about macOS.
 */
export function MacOSLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [login, setLogin] = useState<boolean>(false);
  const [restart, setRestart] = useState<boolean>(false);
  // Booted from the BIOS: start the boot animation straight away.
  const [booting, setBooting] = useState<boolean>(() => isBootState(location.state));
  const [sleep, setSleep] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const resetSession = () => {
    setRestart(false);
    setSleep(false);
    setLogin(false);
    setError(false);
    setBooting(false);
  };

  // Powering off returns to the BIOS/OS picker (always shown first).
  const shutMac = (): void => {
    resetSession();
    navigate(ROUTES.BIOS);
  };

  // Restart also returns through the BIOS so the OS can be re-selected.
  const restartMac = (): void => {
    resetSession();
    navigate(ROUTES.BIOS);
  };

  const sleepMac = (): void => {
    setRestart(false);
    setSleep(true);
    setLogin(false);
    setError(false);
    navigate(MACOS_ROUTES.BOOT);
  };

  const handleBootComplete = () => {
    setBooting(false);
    setRestart(false);
    setSleep(false);
    navigate(login ? MACOS_ROUTES.DESKTOP : MACOS_ROUTES.LOGIN);
  };

  const handleError = (): void => {
    setError(false);
    setLogin(false);
    setRestart(false);
    setSleep(false);
    navigate(MACOS_ROUTES.BOOT);
  };

  const handleLogin = (): void => {
    setLogin(true);
    navigate(MACOS_ROUTES.DESKTOP);
  };

  const outletContext: MacOutletContext = {
    error,
    setError,
    setLogin: handleLogin,
    shutMac,
    sleepMac,
    restartMac,
    restart,
    sleep,
    booting,
    setBooting: handleBootComplete,
    handleError,
  };

  return (
    <WindowProvider>
      <Outlet context={outletContext} />
    </WindowProvider>
  );
}
