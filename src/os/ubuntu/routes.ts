export const UBUNTU_ROUTES = {
  BOOT: '/ubuntu/boot',
  LOGIN: '/ubuntu/login',
  ERROR: '/ubuntu/error',
  DESKTOP: '/ubuntu', // Ubuntu portfolio desktop
  APP: '/ubuntu/:appId', // Deep-link to a single Ubuntu app window
} as const;

/** Build the deep-link path for a single Ubuntu app window (e.g. `/ubuntu/terminal`). */
export const ubuntuAppPath = (appId: string) => `/ubuntu/${appId}`;
