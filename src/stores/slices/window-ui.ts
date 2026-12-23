import type { StateCreator } from 'zustand';

export interface WindowUiSlice {
  // Per-app sidebar visibility. Missing key = the app has no sidebar,
  // which is what the window title bar checks to hide its hamburger.
  sidebarOpenByApp: Record<string, boolean>;
  registerSidebar: (appId: string, initialOpen?: boolean) => void;
  unregisterSidebar: (appId: string) => void;
  toggleSidebar: (appId: string) => void;
  setSidebarOpen: (appId: string, open: boolean) => void;
}

export const createWindowUiSlice: StateCreator<WindowUiSlice> = set => ({
  sidebarOpenByApp: {},
  registerSidebar: (appId, initialOpen = true) =>
    set(state => {
      if (appId in state.sidebarOpenByApp) return state;
      return { sidebarOpenByApp: { ...state.sidebarOpenByApp, [appId]: initialOpen } };
    }),
  unregisterSidebar: appId =>
    set(state => {
      if (!(appId in state.sidebarOpenByApp)) return state;
      const next = { ...state.sidebarOpenByApp };
      delete next[appId];
      return { sidebarOpenByApp: next };
    }),
  toggleSidebar: appId =>
    set(state => {
      if (!(appId in state.sidebarOpenByApp)) return state;
      return {
        sidebarOpenByApp: { ...state.sidebarOpenByApp, [appId]: !state.sidebarOpenByApp[appId] },
      };
    }),
  setSidebarOpen: (appId, open) =>
    set(state => {
      if (!(appId in state.sidebarOpenByApp)) return state;
      return { sidebarOpenByApp: { ...state.sidebarOpenByApp, [appId]: open } };
    }),
});
