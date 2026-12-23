import type { WindowsAppConfig } from '@/os/windows/apps.config';

interface DesktopIconProps {
  app: WindowsAppConfig;
  isSelected: boolean;
  onSelect: () => void;
  onOpen: () => void;
}

/**
 * A single desktop shortcut. Follows the real Windows interaction: one click
 * selects (blue wash), double-click opens. Keyboard users get the same via
 * focus + Enter.
 */
export function DesktopIcon({ app, isSelected, onSelect, onOpen }: DesktopIconProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onDoubleClick={onOpen}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      title={app.title}
      className={[
        'group flex h-24 w-20 flex-col items-center justify-start gap-1 rounded-sm border p-2 text-center outline-none transition-colors',
        isSelected
          ? 'border-white/30 bg-[#0078d4]/40'
          : 'border-transparent hover:border-white/20 hover:bg-white/15 focus-visible:border-white/40 focus-visible:bg-white/15',
      ].join(' ')}
    >
      <img src={app.icon} alt="" aria-hidden className="h-9 w-9 shrink-0 object-contain drop-shadow" />
      {/* Two-line clamp with a text shadow, so labels stay readable on any wallpaper. */}
      <span className="line-clamp-2 text-[11px] leading-tight text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]">{app.title}</span>
    </button>
  );
}

export default DesktopIcon;
