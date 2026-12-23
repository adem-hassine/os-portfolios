import { TASKBAR_HEIGHT } from '@/os/windows/config/layout';
import { useEffect, useRef, type ReactNode } from 'react';

interface FlyoutProps {
  /** Accessible name for the panel. */
  label: string;
  isLight: boolean;
  width: number;
  onClose: () => void;
  children: ReactNode;
}

/** Breathing room between the panel and the screen edges. */
const EDGE_GAP = 8;

/**
 * A taskbar flyout: the rounded acrylic panel that rises from the bottom-right
 * corner, above the taskbar. Shared by the calendar and quick settings, which
 * differ only in their contents.
 *
 * Dismissal follows the Start menu's contract — outside click or Escape — with
 * the launching taskbar button excluded, since it toggles the panel itself.
 */
export function Flyout({ label, isLight, width, onClose, children }: FlyoutProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (ref.current?.contains(target)) return;
      if (target.closest?.('[data-flyout-toggle]')) return;
      onClose();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={label}
      style={{ bottom: TASKBAR_HEIGHT + EDGE_GAP, right: EDGE_GAP, width }}
      className={`win-flyout ${isLight ? 'win-flyout--light' : 'win-flyout--dark'} absolute z-[9550] overflow-hidden rounded-lg shadow-2xl`}
    >
      {children}
    </div>
  );
}

export default Flyout;
