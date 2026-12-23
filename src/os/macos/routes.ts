export const MACOS_ROUTES = {
  BOOT: '/macos/boot',
  LOGIN: '/macos/login',
  DESKTOP: '/macos', // macOS portfolio desktop
  DESKTOP_APP: '/macos/:appId', // Deep-link to a single app window
  PROJECT_DETAILS: '/macos/projects/:projectId', // Deep-link to a project details window
  ERROR: '/macos/error',
} as const;

/** Build the deep-link path for a single macOS app window (e.g. `/macos/contact`). */
export const desktopAppPath = (appId: string) => `/macos/${appId}`;

/** Build the deep-link path for a project details window (e.g. `/macos/projects/portfolio-os`). */
export const projectDetailsPath = (projectId: string) => `/macos/projects/${projectId}`;
