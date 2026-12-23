/**
 * Routes owned by the core. Each OS declares its own paths in
 * `src/os/<id>/routes.ts` and mounts them through its manifest.
 */
export const ROUTES = {
  BIOS: '/', // Firmware / OS picker shown before booting
  OFFLINE: '/offline', // Service-worker offline fallback
} as const;
