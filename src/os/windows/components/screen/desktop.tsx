import { ROUTES } from '@/routes';
import { WINDOWS_ROUTES } from '@/os/windows/routes';
import apps, { appsById } from '@/os/windows/apps.config';
import { TASKBAR_HEIGHT } from '@/os/windows/config/layout';
import { useWindowsStore } from '@/os/windows/store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DesktopIcon } from '../base/desktop-icon';
import Window from '../base/window';
import { ContextMenu, type ContextMenuItem } from './context-menu';
import { StartMenu } from './start-menu';
import { Taskbar } from './taskbar';

interface DesktopProps {
  initialApp?: string;
  onAppChange: (id: string | null) => void;
  wallpaper: string;
  onLock: () => void;
  /** Drives the taskbar's acrylic variant, which follows the wallpaper. */
  isLight: boolean;
}

export function Desktop({ initialApp, onAppChange, wallpaper, onLock, isLight }: DesktopProps) {
  const navigate = useNavigate();
  const windows = useWindowsStore(s => s.windows);
  const focusedId = useWindowsStore(s => s.focusedId);
  const startMenuOpen = useWindowsStore(s => s.startMenuOpen);
  const openWindow = useWindowsStore(s => s.openApp);
  const closeStartMenu = useWindowsStore(s => s.closeStartMenu);
  const toggleThemeMode = useWindowsStore(s => s.toggleThemeMode);

  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);

  const desktopShortcuts = useMemo(() => apps.filter(a => a.desktop_shortcut), []);

  /**
   * Single entry point for launching anything. External apps open a tab,
   * "This PC" is the 404 easter egg (matching the Ubuntu desktop), and
   * everything else becomes a window.
   */
  const openApp = useCallback(
    (id: string) => {
      const app = appsById.get(id);
      if (!app) return;

      if (app.isExternalApp) {
        if (app.url) window.open(app.url, '_blank', 'noopener,noreferrer');
        closeStartMenu();
        return;
      }

      if (id === 'computer') {
        navigate(WINDOWS_ROUTES.NOT_FOUND);
        return;
      }

      openWindow(id);
    },
    [closeStartMenu, navigate, openWindow],
  );

  // Keep the URL pointed at the top-most window (/windows/:appId), or at the
  // bare desktop when nothing is open.
  const hasOpenedAny = useRef(false);
  useEffect(() => {
    if (windows.length > 0) hasOpenedAny.current = true;
    // Stay quiet until the first window exists. On a deep link the store is
    // still empty during this first pass, and syncing here would rewrite
    // /windows/projects back to /windows before the app has opened.
    if (!hasOpenedAny.current) return;
    const top = [...windows].filter(w => !w.minimized).sort((a, b) => b.z - a.z)[0];
    onAppChange(top?.id ?? null);
  }, [windows, onAppChange]);

  // Open the deep-linked app from /windows/:appId once, on first mount.
  const openAppRef = useRef(openApp);
  openAppRef.current = openApp;
  useEffect(() => {
    if (!initialApp) return;
    // A deep link to an app that doesn't exist is a genuine 404.
    if (!appsById.has(initialApp)) {
      navigate(WINDOWS_ROUTES.NOT_FOUND, { replace: true });
      return;
    }
    openAppRef.current(initialApp);
  }, [initialApp, navigate]);

  const menuItems: ContextMenuItem[] = useMemo(
    () => [
      { label: 'Refresh', onClick: () => setSelectedIcon(null) },
      { label: 'Change wallpaper', onClick: toggleThemeMode, separatorBefore: true },
      { label: 'Open Terminal', onClick: () => openApp('terminal') },
      { label: 'Open About Me', onClick: () => openApp('about-me') },
      { label: 'Lock', onClick: onLock, separatorBefore: true },
      { label: 'Switch operating system', onClick: () => navigate(ROUTES.BIOS) },
    ],
    [navigate, onLock, openApp, toggleThemeMode],
  );

  return (
    <div
      className="relative h-full w-full select-none overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${wallpaper})` }}
      onContextMenu={e => {
        e.preventDefault();
        setMenu({ x: e.clientX, y: e.clientY });
      }}
      onMouseDown={e => {
        // A press on empty desktop clears the icon selection.
        if (e.target === e.currentTarget) setSelectedIcon(null);
      }}
    >
      {/*
        The window area stops short of the taskbar so `bounds="parent"` keeps
        windows (and maximized ones) from sliding underneath it.
      */}
      <div className="absolute inset-x-0 top-0" style={{ bottom: TASKBAR_HEIGHT }}>
        <div
          className="absolute inset-0 flex flex-col flex-wrap content-start gap-1 p-2"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setSelectedIcon(null);
          }}
        >
          {desktopShortcuts.map(app => (
            <DesktopIcon
              key={app.id}
              app={app}
              isSelected={selectedIcon === app.id}
              onSelect={() => setSelectedIcon(app.id)}
              onOpen={() => openApp(app.id)}
            />
          ))}
        </div>

        {windows.map(win => (
          <Window key={win.id} win={win} isFocused={focusedId === win.id} />
        ))}
      </div>

      {startMenuOpen && <StartMenu onOpenApp={openApp} onLock={onLock} onPowerOff={() => navigate(ROUTES.BIOS)} />}

      <Taskbar onOpenApp={openApp} isLight={isLight} />

      {menu && <ContextMenu x={menu.x} y={menu.y} items={menuItems} onClose={() => setMenu(null)} />}
    </div>
  );
}

export default Desktop;
