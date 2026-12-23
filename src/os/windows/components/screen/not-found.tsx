import { ROUTES } from '@/routes';
import { resolveThemeMode } from '@/os/windows/config/wallpapers';
import { useWindowsStore } from '@/os/windows/store';
import { useEffect, useReducer, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';

/** The 3D illustration from the design, served statically by Vite. */
const NOT_FOUND_ART = '/windows/404.webp';

/**
 * The bloom behind it: each desktop wallpaper baked down to a 120px thumbnail.
 * Upscaling those is what produces the design's soft blur — a CSS `blur()` over
 * a full-screen 2MB wallpaper costs a repaint of the whole viewport, and under
 * 1KB apiece these also cost nothing to load.
 */
const BACKDROPS = {
  light: '/windows/404-bg-light.webp',
  dark: '/windows/404-bg-dark.webp',
} as const;

/**
 * Windows-styled 404 screen — the counterpart to the Ubuntu white one and the
 * macOS blue fatal-error screen. The backdrop is the shell's own wallpaper
 * blurred out to the bloom the design shows, so light and dark follow whatever
 * theme the desktop was left in. Copy comes from the shared `apps.ui.error`
 * table, the same strings the other two screens use.
 */
export function WindowsNotFound() {
  const { t } = useTranslation('apps');
  const mode = useWindowsStore(s => s.themeMode);
  const restoreThemeMode = useWindowsStore(s => s.restoreThemeMode);
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  // Reached by a deep link the shell never mounted for, so the persisted theme
  // has to be read here rather than inherited from the desktop.
  useEffect(() => {
    restoreThemeMode();
  }, [restoreThemeMode]);

  // "auto" follows the visitor's OS preference, which can change under us.
  useEffect(() => {
    if (mode !== 'auto' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => forceUpdate();
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [mode]);

  const wallpaper = resolveThemeMode(mode);
  const isDark = wallpaper === 'dark';

  const handleRestart = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // "Restart" the site by returning to the BIOS / OS picker at the root.
    window.location.href = ROUTES.BIOS;
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden font-secondary text-white">
      {/* The bloom, stretched from its thumbnail to fill the screen. */}
      <div aria-hidden className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${BACKDROPS[wallpaper]})` }} />
      {/* Knocks the bloom back so the white copy stays readable over it. */}
      <div aria-hidden className={`absolute inset-0 ${isDark ? 'bg-[#020817]/40' : 'bg-[#7aa8d8]/25'}`} />

      <div className="relative flex h-full w-full items-center justify-center overflow-y-auto px-6 py-10">
        <div
          className="flex w-full max-w-[860px] flex-col items-center text-center"
          style={{ textShadow: isDark ? 'none' : '0 1px 14px rgba(3, 24, 64, 0.45)' }}
        >
          <img
            src={NOT_FOUND_ART}
            alt={t('ui.error.title')}
            width={900}
            height={960}
            className="h-auto w-[230px] sm:w-[300px] lg:w-[390px]"
          />

          <h1 className="mt-4 text-[28px] font-bold tracking-wide md:text-[34px] lg:text-[40px]">{t('ui.error.title')}</h1>

          <p className="mt-5 text-[15px] leading-relaxed md:text-[18px] lg:text-[20px]">
            {t('ui.error.intro')} {t('ui.error.restartWebsite')}
          </p>
          <p className="mt-4 max-w-[720px] text-[15px] leading-relaxed md:text-[18px] lg:text-[20px]">{t('ui.error.restartComputer')}</p>

          <p className="mt-5 text-[18px] font-bold md:text-[22px] lg:text-[24px]">Error: 0E : N404 : PT.C0111</p>

          <a
            href={ROUTES.BIOS}
            onClick={handleRestart}
            className="mt-9 inline-flex items-center gap-3 border-b-2 border-white pb-1 text-[20px] font-bold text-white no-underline transition-opacity hover:opacity-80 md:text-[24px] lg:text-[28px]"
          >
            <span>{t('ui.error.button')}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 md:h-6 md:w-6"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default WindowsNotFound;
