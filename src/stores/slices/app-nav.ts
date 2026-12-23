import type { StateCreator } from 'zustand';

export interface AppOpenIntent {
  appId: string;
  args?: Record<string, unknown>;
  nonce: number;
}

export interface AppNavSlice {
  openIntent: AppOpenIntent | null;
  requestOpenApp: (appId: string, args?: Record<string, unknown>) => void;
  clearOpenIntent: () => void;
}

let intentCounter = 0;

export const createAppNavSlice: StateCreator<AppNavSlice> = set => ({
  openIntent: null,
  requestOpenApp: (appId, args) =>
    set(() => ({ openIntent: { appId, args, nonce: ++intentCounter } })),
  clearOpenIntent: () => set(() => ({ openIntent: null })),
});
