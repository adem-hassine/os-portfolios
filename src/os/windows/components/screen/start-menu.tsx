import apps, { type WindowsAppConfig } from '@/os/windows/apps.config';
import { TASKBAR_HEIGHT } from '@/os/windows/config/layout';
import profile from '@/os/windows/config/profile';
import { useWindowsStore } from '@/os/windows/store';
import { useEffect, useMemo, useRef, useState } from 'react';

interface StartMenuProps {
  onOpenApp: (id: string) => void;
  onLock: () => void;
  onPowerOff: () => void;
}

/**
 * The Start menu: a floating acrylic panel above the taskbar with a search
 * box, a "Pinned" grid and an expandable "All apps" list.
 *
 * Typing in the search box filters across every app, which doubles as the
 * Windows search experience without needing a separate search flyout.
 */
export function StartMenu({ onOpenApp, onLock, onPowerOff }: StartMenuProps) {
  const closeStartMenu = useWindowsStore(s => s.closeStartMenu);
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Dismiss on outside click or Escape, like every Windows flyout.
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      // The Start button lives in the taskbar and toggles the menu itself;
      // treating its click as "outside" here would close and immediately reopen.
      if (panelRef.current?.contains(target)) return;
      if ((target as HTMLElement).closest?.('[aria-label="Start"]')) return;
      closeStartMenu();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeStartMenu();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [closeStartMenu]);

  const pinned = useMemo(() => apps.filter(a => a.pinned), []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return apps.filter(a => a.title.toLowerCase().includes(q));
  }, [query]);

  // Search results take over the panel; otherwise show pinned or the full list.
  const list: WindowsAppConfig[] = results ?? (showAll ? apps : pinned);
  const heading = results ? `Results for "${query.trim()}"` : showAll ? 'All apps' : 'Pinned';

  return (
    // Centred with a full-width flex wrapper rather than `left-1/2` +
    // `-translate-x-1/2`: this project runs Tailwind and UnoCSS side by side and
    // both emit transform utilities, so the translate resolves to -100% of the
    // panel width instead of -50%. The wrapper is pointer-events-none so it
    // doesn't swallow clicks on the desktop either side of the menu.
    <div style={{ bottom: TASKBAR_HEIGHT + 8 }} className="pointer-events-none absolute inset-x-0 z-[9500] flex justify-center px-3">
      <div
        ref={panelRef}
        className="win-start-menu pointer-events-auto flex max-h-[560px] w-full max-w-[640px] flex-col overflow-hidden rounded-lg border border-white/10 bg-[#2b2b2b]/95 text-white shadow-2xl backdrop-blur-2xl"
      >
        <div className="p-5 pb-3">
          <label className="sr-only" htmlFor="win-start-search">
            Search apps
          </label>
          <input
            id="win-start-search"
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type here to search"
            autoComplete="off"
            className="w-full rounded-3xl border border-white/15 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/50 focus:border-[#60cdff] focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between px-5 pb-2">
          <h3 className="text-sm font-semibold">{heading}</h3>
          {!results && (
            <button
              type="button"
              onClick={() => setShowAll(prev => !prev)}
              className="rounded bg-white/10 px-3 py-1 text-xs transition-colors hover:bg-white/20"
            >
              {showAll ? 'Back' : 'All apps'}
            </button>
          )}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
          {list.length === 0 ? (
            <p className="px-2 py-6 text-center text-sm text-white/60">No apps match that search.</p>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-1">
              {list.map(app => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => onOpenApp(app.id)}
                  className="flex h-[88px] flex-col items-center justify-center gap-2 rounded px-1 transition-colors hover:bg-white/10"
                >
                  <img src={app.icon} alt="" aria-hidden className="h-8 w-8 object-contain" />
                  <span className="line-clamp-2 text-center text-[11px] leading-tight">{app.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-black/20 px-5 py-3">
          <div className="flex items-center gap-2">
            <img src={profile.avatar} alt="" aria-hidden className="h-8 w-8 rounded-full object-cover" />
            <span className="text-sm">{profile.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                closeStartMenu();
                onLock();
              }}
              aria-label="Lock"
              title="Lock"
              className="flex h-9 w-9 items-center justify-center rounded transition-colors hover:bg-white/10"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
                <path d="M5.75 7V5a2.25 2.25 0 014.5 0v2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onPowerOff}
              aria-label="Power off"
              title="Power off"
              className="flex h-9 w-9 items-center justify-center rounded transition-colors hover:bg-white/10"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                <path d="M8 2v6" strokeLinecap="round" />
                <path d="M4.6 4.2a5 5 0 106.8 0" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StartMenu;
