import { appConfig as siteConfig } from '@/config/app';
import type { OsManifest } from '@/router/os-registry';
import { suspended } from '@/router/suspense';
import { lazy } from 'react';
import { WINDOWS_ROUTES } from './routes';

const WindowsDesktop = lazy(() => import('./index'));
const WindowsLogin = lazy(() => import('./login'));
const WindowsNotFound = lazy(() => import('./components/screen/not-found'));

const manifest: OsManifest = {
  id: 'windows',
  label: 'Windows — Portfolio Desktop',
  hint: 'Boot the Windows-style portfolio experience',
  order: 3,
  entry: WINDOWS_ROUTES.BOOT,
  routes: [
    { path: WINDOWS_ROUTES.DESKTOP, element: suspended(<WindowsDesktop />) },
    // Static paths, so they win over the /windows/:appId deep-link pattern.
    { path: WINDOWS_ROUTES.BOOT, element: suspended(<WindowsLogin />) },
    { path: WINDOWS_ROUTES.LOGIN, element: suspended(<WindowsLogin />) },
    { path: WINDOWS_ROUTES.NOT_FOUND, element: suspended(<WindowsNotFound />) },
    { path: WINDOWS_ROUTES.APP, element: suspended(<WindowsDesktop />) },
  ],
  seo: {
    [WINDOWS_ROUTES.BOOT]: {
      title: `${siteConfig.siteName} | Boot`,
      description: 'Windows-style boot screen for the portfolio experience.',
    },
    [WINDOWS_ROUTES.LOGIN]: {
      title: `${siteConfig.siteName} | Login`,
      description: 'Windows-style login screen for the portfolio experience.',
      keywords: 'portfolio login, windows desktop experience, freelancer portfolio',
    },
  },
};

export default manifest;
