import { appConfig } from '@/config/env';
import { BOOT_STATE, osManifests } from '@/router/os-registry';
import type { KeyboardEvent } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

/** GRUB-style countdown before the highlighted entry boots automatically. */
const AUTO_BOOT_SECONDS = 5;

// One entry per OS folder under src/os/, in manifest order.
const ENTRIES = osManifests;

export function Bios() {
  const navigate = useNavigate();

  const [selected, setSelected] = useState<number>(0);
  const [countdown, setCountdown] = useState<number>(AUTO_BOOT_SECONDS);
  const [autoBoot, setAutoBoot] = useState<boolean>(ENTRIES.length > 0);
  const booted = useRef<boolean>(false);

  const boot = useCallback(
    (index: number) => {
      const entry = ENTRIES[index];
      if (booted.current || !entry) return;
      booted.current = true;
      navigate(entry.entry, { state: BOOT_STATE });
    },
    [navigate],
  );

  // Countdown auto-boots the highlighted entry unless the user interacts.
  useEffect(() => {
    if (!autoBoot) return;
    if (countdown <= 0) {
      boot(selected);
      return;
    }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [autoBoot, countdown, selected, boot]);

  const cancelAutoBoot = useCallback(() => setAutoBoot(false), []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        cancelAutoBoot();
        setSelected(prev => (prev - 1 + ENTRIES.length) % ENTRIES.length);
        break;
      case 'ArrowDown':
        event.preventDefault();
        cancelAutoBoot();
        setSelected(prev => (prev + 1) % ENTRIES.length);
        break;
      case 'Enter':
        event.preventDefault();
        boot(selected);
        break;
      default:
        break;
    }
  };

  const statusLine = useMemo(() => {
    if (ENTRIES.length === 0) return 'No operating system found under src/os/.';
    if (!autoBoot) return 'Automatic boot cancelled. Press Enter to boot the selected entry.';
    return `The highlighted entry will be booted automatically in ${countdown}s.`;
  }, [autoBoot, countdown]);

  return (
    <div
      className="h-screen w-screen bg-black text-[#cfcfcf] font-mono flex flex-col items-center justify-center px-4 outline-none select-none"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="menu"
      aria-label="Boot device selection"
      ref={el => el?.focus()}
    >
      <div className="w-full max-w-3xl">
        <div className="text-center text-sm sm:text-base mb-6 text-[#8f8f8f]">
          {appConfig.appName || 'Portfolio'} — Boot Manager (v{appConfig.appVersion})
        </div>

        <div className="border border-[#4a4a4a] bg-[#111]">
          <div className="border-b border-[#4a4a4a] px-4 py-2 text-xs sm:text-sm text-[#8f8f8f]">
            GNU GRUB — select the operating system to boot
          </div>

          <ul className="p-2">
            {ENTRIES.map((entry, index) => {
              const active = index === selected;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    role="menuitem"
                    aria-current={active}
                    onMouseEnter={() => {
                      cancelAutoBoot();
                      setSelected(index);
                    }}
                    onClick={() => boot(index)}
                    className={`w-full text-left px-4 py-2 text-sm sm:text-base cursor-pointer transition-colors ${
                      active ? 'bg-[#cfcfcf] text-black' : 'text-[#cfcfcf] hover:bg-[#222]'
                    }`}
                  >
                    <span className="inline-block w-4">{active ? '›' : ' '}</span>
                    {entry.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-[#8f8f8f] text-center min-h-[1.5rem]">{statusLine}</p>
        <p className="mt-1 text-[10px] sm:text-xs text-[#6a6a6a] text-center leading-relaxed">
          Use the ↑ and ↓ keys to select the highlighted entry. Press Enter to boot the selected OS.
          <br />
          {ENTRIES[selected]?.hint}
        </p>
      </div>
    </div>
  );
}
