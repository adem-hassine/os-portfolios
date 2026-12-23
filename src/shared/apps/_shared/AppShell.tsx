import { useHostChrome } from '@/shared/components/host-chrome';
import { useStore } from '@/stores';
import { useEffect, type ReactNode, type RefObject } from 'react';
import WindowSidebar from '../window-sidebar';

interface AppShellProps {
  appId: string;
  active?: string;
  onNavigate: (id: string) => void;
  dark?: boolean;
  scrollRef?: RefObject<HTMLDivElement | null>;
  scrollClassName?: string;
  children: ReactNode;
}

const SIDEBAR_W = 'w-[236px]';

// Wraps every "window app" that shows the shared WindowSidebar: registers the
// app with the sidebar-visibility store, then renders the desktop rail and the
// mobile overlay so callers only worry about their own content.
export function AppShell({
  appId,
  active,
  onNavigate,
  dark = false,
  scrollRef,
  scrollClassName = 'no-scroll-bar',
  children,
}: AppShellProps) {
  const sidebarOpen = useStore(s => s.sidebarOpenByApp[appId] ?? true);
  const registerSidebar = useStore(s => s.registerSidebar);
  const unregisterSidebar = useStore(s => s.unregisterSidebar);
  const setSidebarOpen = useStore(s => s.setSidebarOpen);
  // The Windows shell draws one sidebar and background around every window, so
  // there this shell contributes content only — otherwise the window would show
  // two sidebars and the frame's glass would be hidden behind an opaque root.
  const hostChrome = useHostChrome();

  useEffect(() => {
    registerSidebar(appId, true);
    return () => unregisterSidebar(appId);
  }, [appId, registerSidebar, unregisterSidebar]);

  const borderCls = dark ? 'border-white/10' : 'border-black/5';
  const rootCls = dark ? 'bg-[#111827] text-gray-100' : 'bg-white text-gray-900';

  // The `@container/shell` + `@container/content` markers make everything inside
  // respond to the WINDOW's own width via container queries, not the browser
  // viewport. This matters because these apps live in floating, resizable
  // desktop windows: a viewport `md:` breakpoint would misjudge the space when a
  // window is only 60% wide (or user-shrunk) on a large screen. The sidebar rail
  // toggles on the shell width; content grids (in child apps) query the content
  // container's width.
  if (hostChrome) {
    return (
      <div className="@container/shell relative flex h-full w-full select-none">
        <div ref={scrollRef} className={`@container/content relative flex-1 overflow-y-auto ${scrollClassName}`}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`@container/shell relative flex h-full w-full select-none ${rootCls}`}>
      {sidebarOpen && (
        <div className={`hidden ${SIDEBAR_W} shrink-0 border-r ${borderCls} @2xl/shell:block`}>
          <WindowSidebar active={active} onNavigate={onNavigate} />
        </div>
      )}

      {sidebarOpen && (
        <>
          <div className="absolute inset-0 z-20 bg-black/30 @2xl/shell:hidden" onClick={() => setSidebarOpen(appId, false)} />
          <div className={`absolute left-0 top-0 z-30 h-full ${SIDEBAR_W} border-r ${borderCls} shadow-xl @2xl/shell:hidden`}>
            <WindowSidebar active={active} onNavigate={onNavigate} />
          </div>
        </>
      )}

      <div ref={scrollRef} className={`@container/content relative flex-1 overflow-y-auto ${scrollClassName}`}>
        {children}
      </div>
    </div>
  );
}

export default AppShell;
