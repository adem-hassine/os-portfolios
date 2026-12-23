import { ROUTES } from '@/routes';
import { LuWifiOff } from 'react-icons/lu';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export function Offline() {
  const { t } = useTranslation('apps');
  const navigate = useNavigate();

  const handleRetry = () => {
    window.location.reload();
  };

  const handleGoHome = () => {
    navigate(ROUTES.BIOS);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-3xl">
          <LuWifiOff aria-hidden="true" />
        </div>
        <p className="text-sm uppercase tracking-[0.25em] text-white/60">Offline</p>
        <h1 className="mt-3 text-3xl font-semibold">You’re offline</h1>
        <p className="mt-3 text-sm leading-6 text-white/70">
          {t('ui.offline.message', {
            defaultValue:
              'The app is still available, but your network connection is unavailable right now. Try again once you are back online.',
          })}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={handleRetry}
            className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950 transition hover:bg-white/90"
          >
            Retry
          </button>
          <button
            type="button"
            onClick={handleGoHome}
            className="rounded-xl border border-white/15 px-5 py-3 font-medium text-white transition hover:bg-white/10"
          >
            Back to start
          </button>
        </div>
      </div>
    </div>
  );
}
