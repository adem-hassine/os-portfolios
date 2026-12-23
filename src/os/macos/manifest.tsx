import { appConfig as siteConfig } from '@/config/app';
import type { OsManifest } from '@/router/os-registry';
import { suspended } from '@/router/suspense';
import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import './i18n/register';
import { MacOSLayout } from './MacOSLayout';
import { MACOS_ROUTES } from './routes';

const Boot = lazy(() => import('./layouts/boot').then(mod => ({ default: mod.Boot })));
const Login = lazy(() => import('./layouts/login').then(mod => ({ default: mod.Login })));
const DesktopLayout = lazy(() => import('./layouts/DesktopLayout'));
const MacOSInternalFatalError = lazy(() =>
  import('./layouts/internal-fatal-error').then(mod => ({ default: mod.MacOSInternalFatalError })),
);

const manifest: OsManifest = {
  id: 'macos',
  label: 'MacOS — Portfolio Desktop',
  hint: 'Boot the macOS-style portfolio experience',
  order: 1,
  entry: MACOS_ROUTES.BOOT,
  routes: [
    {
      element: <MacOSLayout />,
      children: [
        { path: MACOS_ROUTES.BOOT, element: suspended(<Boot />) },
        { path: MACOS_ROUTES.LOGIN, element: suspended(<Login />) },
        { path: MACOS_ROUTES.DESKTOP, element: suspended(<DesktopLayout />) },
        { path: MACOS_ROUTES.PROJECT_DETAILS, element: suspended(<DesktopLayout />) },
        { path: MACOS_ROUTES.DESKTOP_APP, element: suspended(<DesktopLayout />) },
        { path: MACOS_ROUTES.ERROR, element: suspended(<MacOSInternalFatalError />) },
        { path: '/macos/*', element: suspended(<MacOSInternalFatalError />) },
        { path: '/error', element: <Navigate to={MACOS_ROUTES.ERROR} replace /> },
        { path: '/boot', element: <Navigate to={MACOS_ROUTES.BOOT} replace /> },
        { path: '/login', element: <Navigate to={MACOS_ROUTES.LOGIN} replace /> },
      ],
    },
  ],
  seo: {
    [MACOS_ROUTES.LOGIN]: {
      title: `${siteConfig.siteName} | Login`,
      description: 'Secure desktop-style login screen for the portfolio experience.',
      keywords: 'portfolio login, desktop experience, freelancer portfolio',
    },
    [MACOS_ROUTES.BOOT]: {
      title: `${siteConfig.siteName} | Boot`,
      description: 'Boot screen for the portfolio desktop experience.',
      keywords: 'portfolio boot screen, desktop startup, freelancer portfolio',
    },
    [MACOS_ROUTES.ERROR]: {
      title: `${siteConfig.siteName} | Error`,
      description: 'Internal error page for the portfolio application.',
    },
  },
};

export default manifest;
