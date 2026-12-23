import { TASKBAR_ICONS } from '@/os/windows/config/taskbar';

/**
 * The taskbar's status cluster: the "show hidden icons" chevron followed by
 * network / volume / battery. Purely decorative — they mirror the Windows 11
 * tray without pretending to report real hardware state, which the browser
 * can't reliably provide anyway.
 */
export function SystemTray() {
  return (
    <div className="win-taskbar__hit flex items-center gap-3 rounded px-3 py-2" aria-label="System tray">
      <img src={TASKBAR_ICONS.chevron} alt="" aria-hidden className="win-taskbar__glyph h-[7px] w-3 object-contain" />
      <img src={TASKBAR_ICONS.wifi} alt="" aria-hidden className="win-taskbar__glyph h-4 w-4 object-contain" />
      <img src={TASKBAR_ICONS.speaker} alt="" aria-hidden className="win-taskbar__glyph h-4 w-4 object-contain" />
      <img src={TASKBAR_ICONS.battery} alt="" aria-hidden className="win-taskbar__glyph h-4 w-4 object-contain" />
    </div>
  );
}

export default SystemTray;
