import { ProfileImage } from '@/assets/images';
import { appImages } from '@/os/macos/constants/appImages';
import type { MacActions } from '@/os/macos/interfaces/MacOSStyles';
import { MACOS_ROUTES } from '@/os/macos/routes';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import useIsMobile from '@/shared/hooks/useIsMobile';
import type { KeyboardEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useOutletContext } from 'react-router-dom';
import DesktopLayout from '../DesktopLayout';

interface LoginContextType extends Partial<MacActions> {
  setLogin?: (value: boolean | ((prevVar: boolean) => boolean)) => void;
}

const UNLOCK_TRANSITION_MS = 500;

export function Login() {
  const { t, i18n } = useTranslation('apps');
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const isMobile = useIsMobile();
  const context = useOutletContext<LoginContextType>();
  const navigate = useNavigate();
  const loginStarted = useRef(false);
  const loginTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [unlocking, setUnlocking] = useState(false);

  const [typedPassword, setTypedPassword] = useState<string>('');
  const handleLogin = useCallback(() => {
    if (loginStarted.current) return;
    loginStarted.current = true;
    setUnlocking(true);
    loginTimer.current = setTimeout(() => {
      if (context?.setLogin) context.setLogin(true);
      else navigate(MACOS_ROUTES.DESKTOP);
    }, UNLOCK_TRANSITION_MS);
  }, [context, navigate]);

  const handlePasswordKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleLogin();
    }
  };

  useEffect(() => {
    const continueFromLogin = () => handleLogin();

    // Capture at document level so nested controls cannot swallow the event.
    document.addEventListener('pointerdown', continueFromLogin, true);
    document.addEventListener('keydown', continueFromLogin, true);

    return () => {
      document.removeEventListener('pointerdown', continueFromLogin, true);
      document.removeEventListener('keydown', continueFromLogin, true);
    };
  }, [handleLogin]);

  useEffect(() => () => clearTimeout(loginTimer.current), []);

  useEffect(() => {
    const fakePassword = '1234567';
    let i = 0;
    setTypedPassword('');
    const interval = setInterval(() => {
      if (i < fakePassword.length) {
        setTypedPassword(prev => prev + fakePassword.charAt(i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const locale = i18n.language === 'fr' ? 'fr-FR' : 'en-US';
      // Reference design: "Saturday, 23 August" — weekday + day + long month, no year.
      const formattedDate = now.toLocaleDateString([locale], {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      });
      // Reference design: 24-hour "12:36" — no AM/PM suffix.
      const formattedTime = now.toLocaleTimeString([locale], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      setDate(formattedDate);
      setTime(formattedTime);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000 * 60);
    return () => clearInterval(interval);
  }, [i18n.language]);

  return (
    <div
      className="relative h-screen w-screen overflow-hidden font-clash text-white outline-none"
      onPointerDown={handleLogin}
      onClick={handleLogin}
      onKeyDown={handleLogin}
      tabIndex={0}
      ref={element => element?.focus()}
    >
      <div className="absolute inset-0">
        <DesktopLayout />
      </div>

      <div
        className={`absolute inset-0 z-[100] transform overflow-hidden transition-transform duration-500 ease-in-out ${
          unlocking ? 'pointer-events-none -translate-y-full' : 'translate-y-0'
        }`}
      >
        <img
          src={appImages.wallpapers.loginBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-black/25" aria-hidden="true" />

        <div className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-[8vh] pb-[6vh]">
          <div className="flex flex-col items-center">
            <div className="text-[22px] md:text-[28px] font-semibold tracking-wide text-white/85">{date}</div>
            <div className="mt-2 text-[80px] md:text-[140px] font-extrabold leading-none tracking-tight text-white">{time}</div>
          </div>

          <div className="flex flex-col items-center">
            <img
              src={ProfileImage}
              alt="profile"
              className="mb-3 h-[52px] w-[52px] rounded-full object-cover ring-2 ring-white/70"
              width={52}
              height={52}
              loading="lazy"
              decoding="async"
            />

            {/* Fake password input */}
            <div className="flex h-[46px] w-[260px] items-center rounded-full bg-white/15 py-1.5 pl-6 pr-1.5 text-[36px] leading-none text-white backdrop-blur-sm">
              <span className="flex items-center gap-[6px]">
                {typedPassword.split('').map((_, i) => (
                  <span key={i} className="inline-block h-2 w-2 rounded-full bg-white" />
                ))}
              </span>

              {/* Submit / continue */}
              <button
                type="button"
                aria-label={t('ui.login.continue')}
                className="ml-auto flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/15"
                onClick={handleLogin}
                onKeyDown={handlePasswordKeyDown}
              >
                <IcoMoonIcon name="arrow-circle" className="text-[16px]" />
              </button>
            </div>

            <p className="pt-3 text-center text-[14px] font-medium text-white/85">{t('ui.login.prompt')}</p>

            {isMobile && (
              <button type="button" aria-label={t('ui.login.continue')} className="mt-6 flex justify-center pb-2" onClick={handleLogin}>
                <IcoMoonIcon name="fingerprint" className="text-[48px] text-white/90" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
