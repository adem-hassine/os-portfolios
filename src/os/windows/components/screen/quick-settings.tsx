import { useAudioContext } from '@/providers';
import { t } from '@/os/windows/config/i18n';
import type { ThemeMode } from '@/os/windows/config/wallpapers';
import { useWindowsStore } from '@/os/windows/store';
import { Flyout } from '../base/flyout';

interface QuickSettingsProps {
  isLight: boolean;
  onOpenApp: (id: string) => void;
  onClose: () => void;
}

const PANEL_WIDTH = 360;
/** The dimmer never goes fully black — you still need to see the desktop. */
const BRIGHTNESS_MIN = 30;

const SunIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" strokeLinecap="round" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" strokeLinejoin="round" />
  </svg>
);

const AutoIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M9 20h6M12 16v4" strokeLinecap="round" />
  </svg>
);

/**
 * The quick settings flyout that opens from the taskbar tray: the theme
 * selector over the brightness and volume sliders.
 *
 * Both sliders drive something real — brightness dims the desktop and volume
 * goes to the shared audio provider, so the Media Player follows along.
 */
export function QuickSettings({ isLight, onOpenApp, onClose }: QuickSettingsProps) {
  const { audioState, controls } = useAudioContext();
  const mode = useWindowsStore(s => s.themeMode);
  const onModeChange = useWindowsStore(s => s.setThemeMode);
  const brightness = useWindowsStore(s => s.brightness);
  const onBrightnessChange = useWindowsStore(s => s.setBrightness);
  const volume = audioState.isMuted ? 0 : audioState.volume;

  // WebKit has no ::-moz-range-progress equivalent, so the filled part of the
  // track is a gradient stop the CSS reads from this custom property.
  const fill = (value: number, min: number, max: number) =>
    ({ '--win-slider-fill': `${((value - min) / (max - min)) * 100}%` }) as React.CSSProperties;

  const modes: { id: ThemeMode; label: string; icon: () => React.ReactElement }[] = [
    { id: 'light', label: t('quick.lightMode'), icon: SunIcon },
    { id: 'dark', label: t('quick.darkMode'), icon: MoonIcon },
    { id: 'auto', label: t('quick.auto'), icon: AutoIcon },
  ];

  return (
    <Flyout label={t('quick.title')} isLight={isLight} width={PANEL_WIDTH} onClose={onClose}>
      <div className="grid grid-cols-3 gap-3 p-4">
        {modes.map(({ id, label, icon: Icon }) => (
          <div key={id} className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => onModeChange(id)}
              aria-pressed={mode === id}
              className={`win-quick__tile ${mode === id ? 'is-active' : ''}`}
            >
              <Icon />
            </button>
            <span className="text-[12px] font-medium">{label}</span>
          </div>
        ))}
      </div>

      <div className="win-flyout__divider" />

      <div className="flex flex-col gap-4 p-4">
        <div className="flex items-center gap-3">
          <span className="shrink-0" aria-hidden>
            <SunIcon />
          </span>
          <input
            type="range"
            min={BRIGHTNESS_MIN}
            max={100}
            value={brightness}
            onChange={e => onBrightnessChange(Number(e.target.value))}
            aria-label={t('quick.brightness')}
            className="win-slider"
            style={fill(brightness, BRIGHTNESS_MIN, 100)}
          />
        </div>

        <div className="flex items-center gap-3">
          <button type="button" onClick={controls.toggleMute} aria-label={t('quick.mute')} className="shrink-0">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M11 5L6.5 9H3v6h3.5L11 19V5z" strokeLinejoin="round" />
              {!audioState.isMuted && <path d="M15.5 9.5a3.5 3.5 0 010 5M18 7a7 7 0 010 10" strokeLinecap="round" />}
            </svg>
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={e => controls.setVolume(Number(e.target.value))}
            aria-label={t('quick.volume')}
            className="win-slider"
            style={fill(volume, 0, 100)}
          />
          {/* The design's "more audio settings" affordance; here it opens the
              Media Player, which is where this shell's sound actually lives. */}
          <button
            type="button"
            onClick={() => {
              onOpenApp('music');
              onClose();
            }}
            aria-label={t('quick.audioSettings')}
            className="win-flyout__icon-btn w-auto shrink-0 gap-0.5 px-1"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M4 8h10M18 8h2M4 16h4M12 16h8" strokeLinecap="round" />
              <circle cx="16" cy="8" r="2" />
              <circle cx="10" cy="16" r="2" />
            </svg>
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <polyline points="6 3 11 8 6 13" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </Flyout>
  );
}

export default QuickSettings;
