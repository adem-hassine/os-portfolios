import type { MacOutletContext } from '@/os/macos/MacOSLayout';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import { useInterval } from '@/shared/hooks';
import type { KeyboardEvent } from 'react';
import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';

type BootContextType = Pick<MacOutletContext, 'restart' | 'sleep' | 'booting' | 'setBooting'>;

const loadingInterval = 50; // Faster loading for better UX
const bootingInterval = 1000; // Delay before completing boot

export function Boot() {
  const context = useOutletContext<BootContextType>();
  const restart = context?.restart ?? false;
  const sleep = context?.sleep ?? false;
  const booting = context?.booting ?? false;
  const setBooting = context?.setBooting ?? (() => {});

  const [loading, setLoading] = useState<boolean>(false);
  const [percent, setPercent] = useState<number>(0);

  useEffect(() => {
    if ((restart || booting) && !sleep) setLoading(true);
  }, [restart, booting, sleep]);

  useInterval(
    () => {
      const newPercent = percent + 2; // Faster increment
      if (newPercent >= 100) {
        setPercent(100);
        setTimeout(() => {
          setBooting();
          setLoading(false);
          setPercent(0); // Reset for next time
        }, bootingInterval);
      } else {
        setPercent(newPercent);
      }
    },
    loading ? loadingInterval : null,
  );

  const handleClick = () => {
    if (sleep) setBooting();
    else if (restart || loading) return;
    else setLoading(true);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className="w-full h-screen bg-black flex flex-col items-center justify-center cursor-pointer"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={sleep ? 'Wake up the computer' : 'Boot the computer'}
    >
      {/* Apple Logo */}
      <div className="mb-8">
        <IcoMoonIcon name="apple" className="text-white text-6xl sm:text-8xl" />
      </div>

      {/* Loading Bar */}
      {loading && (
        <div className="w-56 h-1 sm:h-1.5 bg-gray-600 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-100 ease-out"
            style={{
              width: `${percent}%`,
            }}
          />
        </div>
      )}

      {/* Boot Message */}
      {!restart && !loading && (
        <div className="mt-8 text-gray-300 text-sm sm:text-base text-center px-4">Click to {sleep ? 'wake up' : 'boot'}</div>
      )}

      {/* Loading Text */}
      {loading && <div className="mt-4 text-gray-400 text-xs sm:text-sm">{restart ? 'Restarting...' : 'Booting...'}</div>}
    </div>
  );
}
