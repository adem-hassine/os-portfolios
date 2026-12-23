import { ROUTES } from '@/routes';
import { RootLayout } from '@/routes/RootLayout';
import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { BOOT_STATE, osManifests } from './os-registry';
import { suspended } from './suspense';

const Bios = lazy(() => import('@/layouts/bios').then(mod => ({ default: mod.Bios })));
const Offline = lazy(() => import('@/layouts/offline').then(mod => ({ default: mod.Offline })));
const NotFound = lazy(() => import('@/layouts/not-found').then(mod => ({ default: mod.NotFound })));

// With a single OS there is nothing to pick, so `/` boots it directly.
const onlyOs = osManifests.length === 1 ? osManifests[0] : null;
const home = onlyOs ? <Navigate to={onlyOs.entry} replace state={BOOT_STATE} /> : suspended(<Bios />);

/**
 * Core routes plus whatever every `src/os/<id>/manifest.tsx` contributes.
 * Each OS mounts its own desktop and app windows; the core only owns the
 * BIOS picker, the offline fallback and the catch-all 404.
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: ROUTES.BIOS, element: home },
      ...osManifests.flatMap(os => os.routes),
      { path: ROUTES.OFFLINE, element: suspended(<Offline />) },
      // Catch-all: any unknown URL renders the 404 screen.
      { path: '*', element: suspended(<NotFound />) },
    ],
  },
]);
