import { useStore } from '@/stores';
import { DEFAULT_THEME_MODE, isThemeMode, resolveThemeMode, WALLPAPER_STORAGE_KEY, type ThemeMode } from '@/os/windows/config/wallpapers';
import { create } from 'zustand';

/** A single open window on the Windows desktop. */
export interface WinState {
  id: string;
  /** Position/size in pixels, relative to the desktop area (taskbar excluded). */
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
  /** Stacking order — highest is on top. */
  z: number;
  /** Position/size to restore to when un-maximizing. */
  restore: { x: number; y: number; width: number; height: number } | null;
  /**
   * What this window is pointed at — the project id for Project Details, for
   * instance. Reopening the same app with different params retargets the
   * existing window rather than stacking another copy of it.
   */
  params?: Record<string, string>;
  /** Overrides the app's title in the title bar and taskbar tooltip. */
  title?: string;
}

/** Extra options for `openApp`, used by windows that show a specific record. */
export interface OpenAppOptions {
  params?: Record<string, string>;
  title?: string;
}

export type Bounds = Pick<WinState, 'x' | 'y' | 'width' | 'height'>;

interface WindowsStore {
  windows: WinState[];
  focusedId: string | null;
  startMenuOpen: boolean;
  /** Monotonic counter handing out z-indexes; never reused, so focus is stable. */
  zCounter: number;

  /**
   * Light / dark / auto for the whole shell. It lives here rather than in the
   * root component so quick settings and the Home window's Theme switch are
   * the same control rather than two that can disagree.
   */
  themeMode: ThemeMode;
  /** Screen brightness as a percentage; quick settings dims below 100. */
  brightness: number;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
  restoreThemeMode: () => void;
  setBrightness: (value: number) => void;

  /**
   * Which section the Home window is showing. It lives here so the Project
   * Details window's sidebar can steer the Home window instead of owning a
   * second, disagreeing copy of that state.
   */
  homeSection: string;
  setHomeSection: (id: string) => void;

  openApp: (id: string, options?: OpenAppOptions) => void;
  closeApp: (id: string) => void;
  focusApp: (id: string) => void;
  minimizeApp: (id: string) => void;
  /** Task view / "show desktop": clear the screen, then bring it all back. */
  minimizeAll: () => void;
  restoreAll: () => void;
  toggleMaximize: (id: string) => void;
  setBounds: (id: string, bounds: Bounds) => void;

  toggleStartMenu: () => void;
  closeStartMenu: () => void;
}

/**
 * Keep the app-wide theme (the `dark` class every window's content is written
 * against) in step with the shell's own light/dark choice.
 */
function applyAppTheme(mode: ThemeMode) {
  useStore.getState().setTheme(mode === 'auto' ? 'system' : mode);
}

/** New windows cascade down-right so a stack of them stays individually clickable. */
const CASCADE_STEP = 28;
const CASCADE_WRAP = 6;

function nextBounds(count: number): Bounds {
  const vw = typeof window === 'undefined' ? 1280 : window.innerWidth;
  const vh = typeof window === 'undefined' ? 800 : window.innerHeight;
  const width = Math.min(Math.round(vw * 0.68), 1100);
  const height = Math.min(Math.round(vh * 0.72), 760);
  const offset = (count % CASCADE_WRAP) * CASCADE_STEP;
  return {
    width,
    height,
    x: Math.max(0, Math.round((vw - width) / 2) - CASCADE_STEP * 2 + offset),
    y: Math.max(0, Math.round((vh - height) / 2) - CASCADE_STEP * 2 + offset),
  };
}

export const useWindowsStore = create<WindowsStore>((set, get) => ({
  windows: [],
  focusedId: null,
  startMenuOpen: false,
  zCounter: 1,
  themeMode: DEFAULT_THEME_MODE,
  brightness: 100,

  setThemeMode: mode => {
    localStorage.setItem(WALLPAPER_STORAGE_KEY, mode);
    applyAppTheme(mode);
    set({ themeMode: mode });
  },

  // The two-way flip used by the desktop context menu and the Home window's
  // Theme row; quick settings is where the third "auto" option lives.
  toggleThemeMode: () => get().setThemeMode(resolveThemeMode(get().themeMode) === 'dark' ? 'light' : 'dark'),

  restoreThemeMode: () => {
    const stored = localStorage.getItem(WALLPAPER_STORAGE_KEY);
    const mode = isThemeMode(stored) ? stored : DEFAULT_THEME_MODE;
    applyAppTheme(mode);
    set({ themeMode: mode });
  },

  setBrightness: value => set({ brightness: value }),

  homeSection: 'home',
  setHomeSection: id => set({ homeSection: id }),

  openApp: (id, options) => {
    const { windows, zCounter } = get();
    const existing = windows.find(w => w.id === id);

    // Already open: retarget it at whatever was asked for, restore it if
    // minimized, and bring it to the front.
    if (existing) {
      set({
        windows: windows.map(w => (w.id === id ? { ...w, ...options, minimized: false, z: zCounter + 1 } : w)),
        focusedId: id,
        zCounter: zCounter + 1,
        startMenuOpen: false,
      });
      return;
    }

    set({
      windows: [
        ...windows,
        { id, ...options, ...nextBounds(windows.length), minimized: false, maximized: false, z: zCounter + 1, restore: null },
      ],
      focusedId: id,
      zCounter: zCounter + 1,
      startMenuOpen: false,
    });
  },

  closeApp: id =>
    set(state => {
      const windows = state.windows.filter(w => w.id !== id);
      // Focus falls to the topmost remaining window that isn't minimized.
      const next = [...windows].filter(w => !w.minimized).sort((a, b) => b.z - a.z)[0];
      return { windows, focusedId: next?.id ?? null };
    }),

  focusApp: id =>
    set(state => {
      if (state.focusedId === id && !state.windows.find(w => w.id === id)?.minimized) return state;
      const z = state.zCounter + 1;
      return {
        windows: state.windows.map(w => (w.id === id ? { ...w, minimized: false, z } : w)),
        focusedId: id,
        zCounter: z,
      };
    }),

  minimizeApp: id =>
    set(state => {
      const windows = state.windows.map(w => (w.id === id ? { ...w, minimized: true } : w));
      const next = [...windows].filter(w => !w.minimized).sort((a, b) => b.z - a.z)[0];
      return { windows, focusedId: next?.id ?? null };
    }),

  minimizeAll: () =>
    set(state => ({
      windows: state.windows.map(w => ({ ...w, minimized: true })),
      focusedId: null,
    })),

  restoreAll: () =>
    set(state => {
      const windows = state.windows.map(w => ({ ...w, minimized: false }));
      const top = [...windows].sort((a, b) => b.z - a.z)[0];
      return { windows, focusedId: top?.id ?? null };
    }),

  toggleMaximize: id =>
    set(state => ({
      windows: state.windows.map(w => {
        if (w.id !== id) return w;
        if (w.maximized) {
          // Fall back to a sane default if we somehow lost the restore bounds.
          const r = w.restore ?? nextBounds(0);
          return { ...w, maximized: false, ...r, restore: null };
        }
        return { ...w, maximized: true, restore: { x: w.x, y: w.y, width: w.width, height: w.height } };
      }),
    })),

  setBounds: (id, bounds) =>
    set(state => ({
      windows: state.windows.map(w => (w.id === id ? { ...w, ...bounds } : w)),
    })),

  toggleStartMenu: () => set(state => ({ startMenuOpen: !state.startMenuOpen })),
  closeStartMenu: () => set({ startMenuOpen: false }),
}));
