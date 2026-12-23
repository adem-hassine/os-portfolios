import { HostChromeProvider } from '@/shared/components/host-chrome';
import { Sidebar } from '@/os/windows/apps/home/sidebar';
import { useWindowsStore } from '@/os/windows/store';
import { useCallback, type ReactNode } from 'react';

interface AppFrameProps {
  /** Which sidebar row to light up, or undefined for windows outside the nav. */
  section?: string;
  children: ReactNode;
}

/**
 * Sidebar rows that live inside the Home window rather than in one of their
 * own. Everything else maps to the app window that owns it.
 */
const HOME_SECTIONS = new Set(['home', 'projects', 'blog', 'contact']);

const SECTION_APPS: Record<string, string> = {
  about: 'about-me',
  experience: 'about-me',
  skills: 'about-me',
  services: 'about-me',
  settings: 'about-me',
};

/**
 * The chrome every window in the Windows shell shares: the navigation sidebar
 * and a transparent content area that lets the frame's glass through. Only what
 * a caller passes as `children` changes from window to window.
 *
 * `HostChromeProvider` tells the shared app screens (About Me, Projects,
 * Contact) that this frame already supplies a sidebar and a background, so they
 * render their content alone instead of their own Ubuntu-style shell.
 */
export function AppFrame({ section, children }: AppFrameProps) {
  const openApp = useWindowsStore(s => s.openApp);
  const homeSection = useWindowsStore(s => s.homeSection);
  const setHomeSection = useWindowsStore(s => s.setHomeSection);

  // One navigation contract for the whole shell: a row either moves the Home
  // window to its section or opens the window that owns it.
  const navigate = useCallback(
    (id: string) => {
      if (HOME_SECTIONS.has(id)) {
        setHomeSection(id);
        openApp('home');
        return;
      }
      openApp(SECTION_APPS[id] ?? 'home');
    },
    [openApp, setHomeSection],
  );

  // The Home window's highlight follows whichever section it is showing.
  const activeId = section === 'home' ? homeSection : (section ?? '');

  return (
    <div className="flex h-full w-full overflow-hidden text-slate-900 dark:text-white">
      <Sidebar activeId={activeId} onNavigate={navigate} />

      <div className="win-content min-h-0 flex-1 overflow-y-auto">
        <HostChromeProvider>{children}</HostChromeProvider>
      </div>
    </div>
  );
}

export default AppFrame;
