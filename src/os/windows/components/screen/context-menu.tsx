import { TASKBAR_HEIGHT } from '@/os/windows/config/layout';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface ContextMenuItem {
  label: string;
  onClick: () => void;
  /** Draws a divider above this item. */
  separatorBefore?: boolean;
}

interface ContextMenuProps {
  x: number;
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
}

const MENU_WIDTH = 220;
/** Breathing room between the menu and the edges it's clamped against. */
const EDGE_GAP = 8;

/**
 * The desktop right-click menu, in the Windows 11 rounded/acrylic style.
 * Flips against the viewport edges so it never opens off-screen.
 */
export function ContextMenu({ x, y, items, onClose }: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Start at the cursor, then correct once we can measure the rendered menu.
  // Estimating the height instead would let a long menu slide under the taskbar.
  const [pos, setPos] = useState({ left: x, top: y });

  useLayoutEffect(() => {
    const height = ref.current?.offsetHeight ?? 0;
    const maxLeft = window.innerWidth - MENU_WIDTH - EDGE_GAP;
    // Windows never lets a desktop menu run under the taskbar, so clamp to it.
    const maxTop = window.innerHeight - TASKBAR_HEIGHT - height - EDGE_GAP;
    setPos({
      left: Math.max(EDGE_GAP, Math.min(x, maxLeft)),
      top: Math.max(EDGE_GAP, Math.min(y, maxTop)),
    });
  }, [x, y, items.length]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose();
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
      role="menu"
      style={{ left: pos.left, top: pos.top, width: MENU_WIDTH }}
      className="win-context-menu absolute z-[9600] overflow-hidden rounded-lg border border-white/10 bg-[#2b2b2b]/95 py-1.5 text-white shadow-2xl backdrop-blur-2xl"
    >
      {items.map(item => (
        <div key={item.label}>
          {item.separatorBefore && <div className="my-1.5 h-px bg-white/10" />}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              item.onClick();
              onClose();
            }}
            className="w-full px-3 py-1.5 text-left text-[13px] transition-colors hover:bg-white/10"
          >
            {item.label}
          </button>
        </div>
      ))}
    </div>
  );
}

export default ContextMenu;
