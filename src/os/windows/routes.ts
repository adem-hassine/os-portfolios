export const WINDOWS_ROUTES = {
  DESKTOP: '/windows', // Windows portfolio desktop
  BOOT: '/windows/boot', // Windows startup screen
  LOGIN: '/windows/login', // Windows lock / sign-in page
  APP: '/windows/:appId', // Deep-link to a single Windows app window
  NOT_FOUND: '/windows/404', // Windows-styled 404 screen
} as const;

/** Build the deep-link path for a single Windows app window (e.g. `/windows/terminal`). */
export const windowsAppPath = (appId: string) => `/windows/${appId}`;
