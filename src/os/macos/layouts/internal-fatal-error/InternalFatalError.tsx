import type { MacOutletContext } from '@/os/macos/MacOSLayout';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import { cdn } from '@/shared/utils/cdn';
import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useOutletContext } from 'react-router-dom';

const error = cdn('error.webp');

export function MacOSInternalFatalError() {
  const { t } = useTranslation('apps');
  const { restartMac } = useOutletContext<Pick<MacOutletContext, 'restartMac'>>();
  const handleRestartClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (restartMac) {
      restartMac();
    } else {
      window.location.reload();
    }
  };
  return (
    <main className="relative z-[9] min-h-screen w-full overflow-auto bg-[#1A4BED] font-clash text-white">
      <div className="flex min-h-screen w-full flex-col px-6 py-8 tracking-wide sm:px-10 sm:py-10 md:px-16 md:py-12 lg:px-24 lg:py-16">
        <header className="flex items-start justify-between gap-6">
          <img src={error} alt="Fatal error screen" className="h-auto w-16 sm:w-20 md:w-24" />
          <p className="pt-1 text-right font-mono text-xs font-semibold tracking-widest text-white/70 sm:text-sm">0E : N404 : PT.C0111</p>
        </header>

        <section className="my-12 flex w-full flex-1 flex-col justify-center md:my-16">
          <div className="w-full max-w-5xl">
            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">{t('ui.error.title')}</h1>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-white/90 sm:text-lg md:mt-10 md:text-2xl md:leading-relaxed">
              <p>{t('ui.error.intro')}</p>
              <p>{t('ui.error.restartWebsite')}</p>
              <p className="max-w-4xl text-white/75">{t('ui.error.restartComputer')}</p>
            </div>
          </div>
        </section>

        <footer className="flex w-full items-end justify-between gap-6 border-t border-white/25 pt-6 md:pt-8">
          <p className="hidden text-sm font-medium uppercase tracking-[0.18em] text-white/60 sm:block">macOS recovery</p>
          <button
            type="button"
            onClick={handleRestartClick}
            className="group ml-auto flex items-center gap-4 border-b-2 border-white pb-1 text-xl font-semibold tracking-wide transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#1A4BED] sm:text-2xl md:text-3xl"
          >
            <span>{t('ui.error.button')}</span>
            <IcoMoonIcon name="arrow" className="text-xl transition-transform group-hover:translate-x-1 md:text-2xl" />
          </button>
        </footer>
      </div>
    </main>
  );
}
