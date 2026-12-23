import '@/i18n';
import '@/index.css';
import { router } from '@/router';
import { ErrorBoundary, Spinner, UpdateToast } from '@/shared/components';
import { useServiceWorker } from '@/shared/hooks';
import { errorHandler } from '@/shared/services';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import 'uno.css';

const AppErrorFallback = (
  <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-4">
    <div className="max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-2xl backdrop-blur">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="mt-2 text-sm text-white/70">The app hit an unexpected error. Refresh the page or try again.</p>
      <div className="mt-6 flex justify-center">
        <Spinner size="sm" color="#ffffff" message="Recovering..." />
      </div>
    </div>
  </div>
);

function AppShell() {
  const { updateReady, reloadPage, dismissUpdate } = useServiceWorker();

  return (
    <>
      <RouterProvider router={router} />
      {updateReady && <UpdateToast onReload={reloadPage} onDismiss={dismissUpdate} />}
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary
      fallback={AppErrorFallback}
      onError={(error, errorInfo) => {
        errorHandler.log(error, 'react', 'critical', { componentStack: errorInfo.componentStack });
      }}
    >
      <AppShell />
    </ErrorBoundary>
  </StrictMode>,
);
