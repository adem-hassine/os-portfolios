import { createContext, useContext, type ReactNode } from 'react';

/**
 * Signals that the surrounding OS window already draws the sidebar and the
 * window background, so an app screen should render its content only.
 *
 * The Ubuntu shell gives each app screen its own sidebar and opaque surface;
 * the Windows shell draws one set of chrome around every window instead. Rather
 * than forking those screens, the Windows window frame provides this context
 * and the shared `AppShell` steps aside when it sees it.
 */
const HostChromeContext = createContext(false);

export function HostChromeProvider({ children }: { children: ReactNode }) {
  return <HostChromeContext.Provider value={true}>{children}</HostChromeContext.Provider>;
}

/** True when the host window already supplies sidebar + background chrome. */
export const useHostChrome = () => useContext(HostChromeContext);

export default HostChromeProvider;
