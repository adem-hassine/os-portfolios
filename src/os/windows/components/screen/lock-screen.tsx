import { ProfileImage } from '@/assets/images';
import { getLang, t } from '@/os/windows/config/i18n';
import { LOCK_WALLPAPER } from '@/os/windows/config/lock';
import { useEffect, useState } from 'react';

interface LockScreenProps {
  isLocked: boolean;
  unlock: () => void;
}

/** How many placeholder dots fill the password pill, one every 300ms. */
const PASSWORD_LENGTH = 6;

/**
 * The Windows 11 greeter: date and clock over the stock bloom wallpaper, with
 * the account avatar and a password pill near the bottom. Any click or key
 * press unlocks, matching the Ubuntu shell's lock screen.
 */
export function LockScreen({ isLocked, unlock }: LockScreenProps) {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const [dots, setDots] = useState(0);

  // Click/key anywhere unlocks. Bound only while locked so the desktop keeps
  // its own handlers once the greeter is gone, and bound on the next frame so
  // the very click that locked the screen doesn't immediately unlock it.
  useEffect(() => {
    if (!isLocked) return;
    const onUnlock = () => unlock();
    const frame = requestAnimationFrame(() => {
      window.addEventListener('click', onUnlock);
      window.addEventListener('keydown', onUnlock);
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('click', onUnlock);
      window.removeEventListener('keydown', onUnlock);
    };
  }, [isLocked, unlock]);

  // The dots type themselves in, as in the reference design.
  useEffect(() => {
    if (!isLocked) {
      setDots(0);
      return;
    }
    setDots(0);
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev >= PASSWORD_LENGTH) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 300);
    return () => clearInterval(interval);
  }, [isLocked]);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const locale = getLang() === 'fr' ? 'fr-FR' : 'en-GB';
      // Design: "Saturday, 23 August" — weekday, comma, day and long month, no
      // year. Built from two parts because no single locale gives exactly that
      // shape: en-GB drops the comma, en-US puts the month first.
      const weekday = now.toLocaleDateString([locale], { weekday: 'long' });
      const dayMonth = now.toLocaleDateString([locale], { day: 'numeric', month: 'long' });
      setDate(`${weekday}, ${dayMonth}`);
      // Design: 24-hour "12:36", no AM/PM suffix.
      setTime(now.toLocaleTimeString([locale], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };

    update();
    const interval = setInterval(update, 1000 * 15);
    return () => clearInterval(interval);
  }, [isLocked]);

  return (
    <div
      id="windows-lock-screen"
      style={{ backgroundImage: `url(${LOCK_WALLPAPER})` }}
      className={`${isLocked ? 'visible translate-y-0' : 'invisible -translate-y-full'} absolute inset-0 z-[10000] m-0 select-none overflow-hidden bg-cover bg-center bg-no-repeat p-0 font-clash text-white outline-none transition-transform duration-500`}
    >
      <div className="flex h-full w-full flex-col items-center justify-between pb-[5vh] pt-[13vh]">
        <div className="flex flex-col items-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
          <div className="text-center text-[24px] font-semibold leading-none md:text-[32px]">{date}</div>
          <div className="mt-3 text-center text-[64px] font-semibold leading-none md:text-[120px]">{time}</div>
        </div>

        <div className="flex flex-col items-center">
          <img
            src={ProfileImage}
            alt=""
            aria-hidden
            className="mb-3 h-[56px] w-[56px] rounded-full object-cover ring-2 ring-white/70"
            width={56}
            height={56}
            decoding="async"
          />

          <div className="flex h-[46px] w-[280px] items-center rounded-full bg-white/20 pl-6 pr-[6px] backdrop-blur-md">
            <span className="flex items-center gap-[7px]">
              {Array.from({ length: dots }, (_, i) => (
                <span key={i} className="inline-block h-[9px] w-[9px] rounded-full bg-white" />
              ))}
            </span>

            <button
              type="button"
              onClick={unlock}
              aria-label={t('lock.hint')}
              className="ml-auto flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-white/20"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            </button>
          </div>

          <p className="pt-3 text-center text-[14px] font-medium drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">{t('lock.hint')}</p>
        </div>
      </div>
    </div>
  );
}

export default LockScreen;
