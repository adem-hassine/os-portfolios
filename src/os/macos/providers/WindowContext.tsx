import apps from '@/os/macos/data/apps';
import type { AppsData } from '@/os/macos/data/socials';
import React, { createContext, useCallback, useContext, useState } from 'react';

export interface WindowState {
  id: string;
  zIndex: number;
  isMax: boolean;
  isMin: boolean;
  x?: number;
  y?: number;
}

interface WindowContextType {
  activeWindows: WindowState[];
  focusedWindow?: AppsData;
  maxZ: number;
  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  maximizeWindow: (id: string, target?: boolean) => void;
  minimizeWindow: (id: string) => void;
  isWindowOpen: (id: string) => boolean;
  isWindowMin: (id: string) => boolean;
  isWindowMax: (id: string) => boolean;
  getWindowZ: (id: string) => number;
}

const WindowContext = createContext<WindowContextType | null>(null);

export function WindowProvider({ children }: { children: React.ReactNode }) {
  const [activeWindows, setActiveWindows] = useState<WindowState[]>([]);
  const [maxZ, setMaxZ] = useState(10);
  const focusedWindow = apps.find(app => {
    const focusedApp = activeWindows.reduce(
      (prev, current) => (current.zIndex > prev.zIndex ? current : prev),
      activeWindows[0] || {
        id: '',
        zIndex: 0,
        isMax: false,
        isMin: false,
      },
    );
    return app.id === focusedApp.id;
  });
  const openWindow = useCallback(
    (id: string) => {
      setActiveWindows(prev => {
        const existing = prev.find(w => w.id === id);
        if (existing) {
          const newZ = maxZ + 1;
          setMaxZ(newZ);
          return prev.map(w => (w.id === id ? { ...w, isMin: false, zIndex: newZ } : w));
        }
        const newZ = maxZ + 1;
        setMaxZ(newZ);
        return [...prev, { id, zIndex: newZ, isMax: false, isMin: false }];
      });
    },
    [maxZ],
  );

  const closeWindow = useCallback((id: string) => {
    setActiveWindows(prev => prev.filter(w => w.id !== id));
  }, []);

  const focusWindow = useCallback(
    (id: string) => {
      setActiveWindows(prev => {
        const newZ = maxZ + 1;
        setMaxZ(newZ);
        return prev.map(w => (w.id === id ? { ...w, zIndex: newZ, isMin: false } : w));
      });
    },
    [maxZ],
  );

  const maximizeWindow = useCallback((id: string, target?: boolean) => {
    setActiveWindows(prev =>
      prev.map(w => {
        if (w.id !== id) return w;
        const newMax = target !== undefined ? target : !w.isMax;
        return { ...w, isMax: newMax };
      }),
    );
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setActiveWindows(prev => prev.map(w => (w.id === id ? { ...w, isMin: true } : w)));
  }, []);

  const isWindowOpen = (id: string) => activeWindows.some(w => w.id === id);
  const isWindowMin = (id: string) => activeWindows.find(w => w.id === id)?.isMin ?? false;
  const isWindowMax = (id: string) => activeWindows.find(w => w.id === id)?.isMax ?? false;
  const getWindowZ = (id: string) => activeWindows.find(w => w.id === id)?.zIndex ?? 10;

  return (
    <WindowContext.Provider
      value={{
        activeWindows,
        maxZ,
        openWindow,
        closeWindow,
        focusWindow,
        maximizeWindow,
        minimizeWindow,
        isWindowOpen,
        isWindowMin,
        isWindowMax,
        getWindowZ,
        focusedWindow,
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}

export function useWindows() {
  const ctx = useContext(WindowContext);
  if (!ctx) throw new Error('useWindows must be used within WindowProvider');
  return ctx;
}
