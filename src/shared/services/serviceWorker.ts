import { appConfig } from '@/config/app';

interface ServiceWorkerUpdateInfo {
  registration: ServiceWorkerRegistration;
  waitingWorker: ServiceWorker;
}

/**
 * Register the app service worker for offline caching.
 * Uses the production build output served from /public/sw.js.
 */
export const registerServiceWorker = async (
  onUpdate?: (info: ServiceWorkerUpdateInfo) => void,
): Promise<ServiceWorkerRegistration | null> => {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV || !appConfig.enableServiceWorker || !appConfig.enableOfflineMode) {
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.register('/sw.js');

    registration.addEventListener('updatefound', () => {
      const installingWorker = registration.installing;
      if (!installingWorker) return;

      installingWorker.addEventListener('statechange', () => {
        if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
          onUpdate?.({
            registration,
            waitingWorker: installingWorker,
          });
        }
      });
    });

    return registration;
  } catch (error) {
    console.error('Service worker registration failed:', error);
    return null;
  }
};

/**
 * Tell a waiting worker to activate immediately.
 */
export const skipWaitingServiceWorker = (registration: ServiceWorkerRegistration): void => {
  registration.waiting?.postMessage({ type: 'SKIP_WAITING' });
};
