import { t } from '@/os/windows/config/i18n';
import { isBootState } from '@/router/os-registry';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** How long the logo and spinner stay up. */
const BOOT_DURATION_MS = 2500;

/** Fade from the boot screen to whatever is underneath. */
const BOOT_FADE_MS = 500;

// Once per page load: moving between the login page and the desktop, or
// locking, doesn't boot again. Booting from the BIOS always does.
let bootedThisSession = false;

/**
 * Whether the boot screen should be up. Call it from the first Windows screen
 * that renders (the login page or the desktop), never from a redirect.
 */
export function useBootScreen(force = false): boolean {
  const location = useLocation();
  const [booting, setBooting] = useState(() => force || isBootState(location.state) || !bootedThisSession);

  useEffect(() => {
    if (!booting) return;
    bootedThisSession = true;
    const timer = setTimeout(() => setBooting(false), BOOT_DURATION_MS);
    return () => clearTimeout(timer);
  }, [booting]);

  return booting;
}

/** The Windows 11 four-pane logo, drawn so it stays sharp at any size. */
function WindowsLogo() {
  return (
    <svg viewBox="0 0 88 88" className="h-20 w-20 md:h-24 md:w-24" aria-hidden>
      <rect x="0" y="0" width="42" height="42" fill="#0078d4" />
      <rect x="46" y="0" width="42" height="42" fill="#0078d4" />
      <rect x="0" y="46" width="42" height="42" fill="#0078d4" />
      <rect x="46" y="46" width="42" height="42" fill="#0078d4" />
    </svg>
  );
}

/**
 * Windows boot screen: the logo with the spinning dots below it, on black,
 * over everything (lock screen included). Fades out when `visible` turns off.
 */
export function BootScreen({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden={!visible}
      className={`absolute inset-0 z-[10001] flex select-none items-center justify-center bg-black transition-opacity ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      style={{ transitionDuration: `${BOOT_FADE_MS}ms` }}
    >
      <WindowsLogo />
      <div className="absolute bottom-[22%]">
        <div className="win-boot-spinner" aria-hidden>
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      {visible && (
        <span className="sr-only" role="status">
          {t('boot.loading')}
        </span>
      )}
    </div>
  );
}

export default BootScreen;
