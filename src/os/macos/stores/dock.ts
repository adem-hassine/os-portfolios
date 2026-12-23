import { create } from "zustand";

export interface DockState {
  dockSize: number;
  dockMag: number;
  setDockSize: (v: number) => void;
  setDockMag: (v: number) => void;
}

// macOS-only dock settings, kept out of the shared store so the core never
// depends on the macOS desktop.
export const useDockStore = create<DockState>((set) => ({
  dockSize: 50,
  dockMag: 2,
  setDockSize: (v) => set(() => ({ dockSize: v })),
  setDockMag: (v) => set(() => ({ dockMag: v }))
}));
