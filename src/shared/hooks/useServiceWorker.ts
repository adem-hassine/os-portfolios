import { registerServiceWorker, skipWaitingServiceWorker } from '@/shared/services/serviceWorker';
import { useEffect, useState } from 'react';

interface ServiceWorkerState {
  updateReady: boolean;
  reloadPage: () => void;
  dismissUpdate: () => void;
}

/**
 * Hook to manage service worker registration/update prompts.
 */
export function useServiceWorker(): ServiceWorkerState {
  const [updateReady, setUpdateReady] = useState(false);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    void registerServiceWorker(info => {
      // We only show the prompt; the caller decides when to reload.
      if (info.waitingWorker) {
        setRegistration(info.registration);
        setUpdateReady(true);
      }
    });
  }, []);

  const reloadPage = () => {
    if (registration) {
      navigator.serviceWorker.addEventListener(
        'controllerchange',
        () => {
          window.location.reload();
        },
        { once: true },
      );

      skipWaitingServiceWorker(registration);
      return;
    }

    window.location.reload();
  };

  const dismissUpdate = () => {
    setUpdateReady(false);
  };

  return { updateReady, reloadPage, dismissUpdate };
}
