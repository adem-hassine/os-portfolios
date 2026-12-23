import type { OsManifest } from '@/router/os-registry';
import { suspended } from '@/router/suspense';
import { lazy } from 'react';
import { UBUNTU_ROUTES } from './routes';

const UbuntuDesktop = lazy(() => import('./index'));
const UbuntuNotFound = lazy(() => import('@/layouts/not-found').then(mod => ({ default: mod.NotFound })));

const manifest: OsManifest = {
  id: 'ubuntu',
  label: 'Ubuntu — Portfolio Desktop',
  hint: 'Boot the Ubuntu-style portfolio experience',
  order: 2,
  entry: UBUNTU_ROUTES.BOOT,
  routes: [
    { path: UBUNTU_ROUTES.BOOT, element: suspended(<UbuntuDesktop />) },
    { path: UBUNTU_ROUTES.LOGIN, element: suspended(<UbuntuDesktop />) },
    { path: UBUNTU_ROUTES.ERROR, element: suspended(<UbuntuNotFound />) },
    { path: UBUNTU_ROUTES.DESKTOP, element: suspended(<UbuntuDesktop />) },
    { path: UBUNTU_ROUTES.APP, element: suspended(<UbuntuDesktop />) },
    { path: '/ubuntu/*', element: suspended(<UbuntuNotFound />) },
  ],
};

export default manifest;
