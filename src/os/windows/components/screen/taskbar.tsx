import apps, { appsById } from '@/os/windows/apps.config';
import { t } from '@/os/windows/config/i18n';
import { TASKBAR_HEIGHT } from '@/os/windows/config/layout';
import { TASKBAR_APP_ICONS, TASKBAR_ICONS, TASKBAR_PINNED_ORDER } from '@/os/windows/config/taskbar';
import { useWindowsStore } from '@/os/windows/store';
import { useMemo, useState } from 'react';
import { Clock } from '../util/clock';
import { SystemTray } from '../util/system-tray';
import { Weather } from '../util/weather';
import { CalendarFlyout } from './calendar-flyout';
import { QuickSettings } from './quick-settings';

interface TaskbarProps {
  onOpenApp: (id: string) => void;
  /** Light acrylic over the light wallpaper, dark over the dark one. */
  isLight: boolean;
}

/** Only one taskbar flyout is open at a time, as in Windows. */
type OpenFlyout = 'calendar' | 'quick-settings' | null;

/**
 * Windows 11 taskbar: an acrylic bar with the weather widget at the left, the
 * centre-aligned button cluster (Start, Search, Task view, then pinned and
 * running apps) and the tray/clock at the right.
 */
export function Taskbar({ onOpenApp, isLight }: TaskbarProps) {
  const windows = useWindowsStore(s => s.windows);
  const focusedId = useWindowsStore(s => s.focusedId);
  const startMenuOpen = useWindowsStore(s => s.startMenuOpen);
  const toggleStartMenu = useWindowsStore(s => s.toggleStartMenu);
  const focusApp = useWindowsStore(s => s.focusApp);
  const minimizeApp = useWindowsStore(s => s.minimizeApp);
  const restoreAll = useWindowsStore(s => s.restoreAll);
  const minimizeAll = useWindowsStore(s => s.minimizeAll);

  const [flyout, setFlyout] = useState<OpenFlyout>(null);
  const toggleFlyout = (next: Exclude<OpenFlyout, null>) => setFlyout(prev => (prev === next ? null : next));

  // Pinned apps always show; anything else that's open joins them, in the order
  // it was opened, so the bar doesn't reshuffle under the pointer.
  const items = useMemo(() => {
    const rank = (id: string) => {
      const i = TASKBAR_PINNED_ORDER.indexOf(id);
      return i === -1 ? TASKBAR_PINNED_ORDER.length : i;
    };
    const pinned = apps
      .filter(a => a.taskbar)
      .map(a => a.id)
      .sort((a, b) => rank(a) - rank(b));
    const running = windows.map(w => w.id).filter(id => !pinned.includes(id));
    return [...pinned, ...running];
  }, [windows]);

  // Clicking a running app's button focuses it, or minimizes it if it's already
  // the focused window — the standard Windows toggle.
  const handleClick = (id: string) => {
    const win = windows.find(w => w.id === id);
    if (!win) return onOpenApp(id);
    if (focusedId === id && !win.minimized) return minimizeApp(id);
    focusApp(id);
  };

  // Task view stands in for the real thing: it clears the desktop, and a second
  // press brings everything back.
  const anyVisible = windows.some(w => !w.minimized);
  const toggleTaskView = () => (anyVisible ? minimizeAll() : restoreAll());

  return (
    <div
      style={{ height: TASKBAR_HEIGHT }}
      className={`win-taskbar ${isLight ? 'win-taskbar--light' : 'win-taskbar--dark'} absolute bottom-0 left-0 z-[9000] flex w-full items-center px-2`}
    >
      <div className="flex flex-1 items-center justify-start">
        <Weather />
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={toggleStartMenu}
          aria-label="Start"
          aria-expanded={startMenuOpen}
          className={`win-taskbar__btn ${startMenuOpen ? 'is-active' : ''}`}
        >
          <img src={TASKBAR_ICONS.start} alt="" aria-hidden className="h-[26px] w-[26px] object-contain" />
        </button>

        <button type="button" onClick={toggleStartMenu} aria-label="Search" className="win-taskbar__btn">
          <img src={TASKBAR_ICONS.search} alt="" aria-hidden className="win-taskbar__glyph h-[26px] w-[26px] object-contain" />
        </button>

        <button type="button" onClick={toggleTaskView} aria-label="Task view" className="win-taskbar__btn">
          <img src={TASKBAR_ICONS.taskView} alt="" aria-hidden className="h-[26px] w-[26px] object-contain" />
        </button>

        {items.map(id => {
          const app = appsById.get(id);
          if (!app) return null;
          const win = windows.find(w => w.id === id);
          const isRunning = Boolean(win);
          const isActive = focusedId === id && !win?.minimized;

          return (
            <button
              key={id}
              type="button"
              onClick={() => handleClick(id)}
              title={app.title}
              aria-label={app.title}
              className={`win-taskbar__btn ${isActive ? 'is-active' : ''}`}
            >
              <img src={TASKBAR_APP_ICONS[id] ?? app.icon} alt="" aria-hidden className="h-[26px] w-[26px] object-contain" />
              {/* The underline pill: short when running, wider when focused. */}
              {isRunning && <span className={`win-taskbar__pill ${isActive ? 'w-4' : 'w-1.5'}`} />}
            </button>
          );
        })}
      </div>

      <div className="flex flex-1 items-center justify-end">
        <button
          type="button"
          data-flyout-toggle
          onClick={() => toggleFlyout('quick-settings')}
          aria-label={t('quick.title')}
          aria-expanded={flyout === 'quick-settings'}
          className={`win-taskbar__hit rounded ${flyout === 'quick-settings' ? 'is-active' : ''}`}
        >
          <SystemTray />
        </button>
        <button
          type="button"
          data-flyout-toggle
          onClick={() => toggleFlyout('calendar')}
          aria-label="Date and time"
          aria-expanded={flyout === 'calendar'}
          className={`win-taskbar__hit rounded px-3 py-1 ${flyout === 'calendar' ? 'is-active' : ''}`}
        >
          <Clock />
        </button>
      </div>

      {flyout === 'calendar' && <CalendarFlyout isLight={isLight} onClose={() => setFlyout(null)} />}
      {flyout === 'quick-settings' && <QuickSettings isLight={isLight} onOpenApp={onOpenApp} onClose={() => setFlyout(null)} />}
    </div>
  );
}

export default Taskbar;
