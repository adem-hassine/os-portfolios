import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';

// Local asset (moved into the repo under public/images). Served statically by Vite.
const notFoundIcon = '/images/notfound.png';

/**
 * Ubuntu-styled 404 screen. White background with a grey "dead computer"
 * glyph and the Ubuntu-orange "Restart Website" action — the counterpart to
 * the blue macOS fatal-error screen. Reuses the shared `apps.ui.error` copy.
 */
export function NotFound() {
  const { t } = useTranslation('apps');

  const handleRestart = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // "Restart" the site by returning to the BIOS / OS picker at the root.
    window.location.href = '/';
  };

  return (
    <div
      style={{ backgroundColor: '#ffffff' }}
      className="flex min-h-screen w-full items-center justify-center overflow-auto px-6 py-12 font-clash text-[#6b6b6b]"
    >
      <div className="flex w-full max-w-[760px] flex-col items-center text-center">
        <img
          src={notFoundIcon}
          alt={t('ui.error.title')}
          className="mb-10 h-auto w-[180px] md:w-[240px]"
          width={240}
          height={240}
        />

        <h1 className="text-[26px] font-semibold tracking-wide text-[#5a5a5a] md:text-[32px]">
          {t('ui.error.title')}
        </h1>

        <p className="mt-6 text-[16px] leading-relaxed md:text-[20px]">
          {t('ui.error.intro')} {t('ui.error.restartWebsite')}
        </p>
        <p className="mt-4 text-[16px] leading-relaxed md:text-[20px]">{t('ui.error.restartComputer')}</p>

        <p className="mt-6 text-[18px] font-semibold text-[#5a5a5a] md:text-[24px]">Error: 0E : N404 : PT.C0111</p>

        <a
          href="/"
          onClick={handleRestart}
          className="mt-10 inline-flex items-center gap-3 border-b-2 border-[#E95420] pb-1 text-[20px] font-bold text-[#E95420] no-underline md:text-[28px]"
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
  );
}
