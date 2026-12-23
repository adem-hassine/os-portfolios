import { getLang } from '@/os/windows/config/i18n';
import { useEffect, useState } from 'react';

/**
 * Taskbar clock: time over date, right-aligned — the Windows 11 layout.
 * Locale follows the app's current language, same as the Ubuntu shell's clock.
 */
export function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(id);
  }, []);

  const locale = getLang() === 'fr' ? 'fr-FR' : 'en-US';

  return (
    <div className="flex flex-col items-end leading-tight">
      <span className="whitespace-nowrap text-[12px]">{now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })}</span>
      <span className="whitespace-nowrap text-[12px]">
        {now.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric' })}
      </span>
    </div>
  );
}

export default Clock;
