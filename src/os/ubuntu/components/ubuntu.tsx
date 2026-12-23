import { onLanguageChanged } from '@/shared/apps/config/i18n';
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import ReactGA from 'react-ga4';
import BootingScreen from './screen/booting_screen';
import Desktop from './screen/desktop';
import LockScreen from './screen/lock_screen';
import Navbar from './screen/navbar';

interface UbuntuProps {
  initialApp?: string;
  phase: 'boot' | 'login' | 'desktop';
  onBootComplete: () => void;
  onLogin: () => void;
  onAppChange: (id: string | null) => void;
}

const BOOT_DURATION_MS = 3000;

export default function Ubuntu({ initialApp, phase, onBootComplete, onLogin, onAppChange }: UbuntuProps) {
  const [booting, setBooting] = useState(phase === 'boot');
  const [shutDown, setShutDown] = useState(false);
  const [screenLocked, setScreenLocked] = useState(phase !== 'desktop');
  const [bgImageName, setBgImageName] = useState('default');

  const bootingRef = useRef(true);
  bootingRef.current = booting;

  // Re-render the whole desktop when the language changes (en/fr) so every
  // app picks up the new strings.
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  const getLocalData = () => {
    // Get Previously selected Background Image
    let bg_image_name = localStorage.getItem('bg-image');
    if (bg_image_name !== null && bg_image_name !== undefined) {
      setBgImageName(bg_image_name);
    }
  };

  useEffect(() => {
    getLocalData();
    const offLang = onLanguageChanged(() => forceUpdate());

    const bootTimer =
      phase === 'boot'
        ? setTimeout(() => {
            setBooting(false);
            onBootComplete();
          }, BOOT_DURATION_MS)
        : undefined;

    return () => {
      clearTimeout(bootTimer);
      if (offLang) offLang();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lockScreen = () => {
    // google analytics
    ReactGA.send({ hitType: 'pageview', page: '/lock-screen', title: 'Lock Screen' });
    ReactGA.event({
      category: `Screen Change`,
      action: `Set Screen to Locked`,
    });

    (document.getElementById('status-bar') as HTMLElement)?.blur();
    setTimeout(() => {
      setScreenLocked(true);
    }, 100);
    localStorage.setItem('screen-locked', 'true');
  };

  const shutDownScreen = () => {
    ReactGA.send({ hitType: 'pageview', page: '/switch-off', title: 'Shutdown' });
    ReactGA.event({
      category: `Screen Change`,
      action: `Shut Down`,
    });

    (document.getElementById('status-bar') as HTMLElement)?.blur();
    setScreenLocked(true);
    setShutDown(true);
  };

  const turnOn = () => {
    setShutDown(false);
    setBooting(true);
    setTimeout(() => setBooting(false), BOOT_DURATION_MS);
  };

  // Stable identity: LockScreen attaches this directly via addEventListener
  // during render (not inside an effect), so it must keep the same reference
  // across renders or listeners would pile up on every re-render.
  const unLockScreen = useCallback(() => {
    if (bootingRef.current) return;

    ReactGA.send({ hitType: 'pageview', page: '/desktop', title: 'Custom Title' });

    window.removeEventListener('click', unLockScreen);
    window.removeEventListener('keypress', unLockScreen);

    setScreenLocked(false);
    localStorage.setItem('screen-locked', 'false');
    onLogin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeBackgroundImage = (img_name: string): void => {
    setBgImageName(img_name);
    localStorage.setItem('bg-image', img_name);
  };

  return (
    <div className="w-screen h-screen overflow-hidden" id="monitor-screen">
      <LockScreen isLocked={screenLocked} bgImgName={bgImageName} unLockScreen={unLockScreen} />
      <Navbar lockScreen={lockScreen} shutDown={shutDownScreen} />
      <Desktop
        bg_image_name={bgImageName}
        changeBackgroundImage={changeBackgroundImage}
        initialApp={initialApp}
        onAppChange={onAppChange}
      />

      <BootingScreen visible={booting} isShutDown={shutDown} turnOn={turnOn} />
    </div>
  );
}
