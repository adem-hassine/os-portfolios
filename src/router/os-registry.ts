import type { RouteObject } from 'react-router-dom';

/** Page title/description for one OS screen, merged into the site defaults. */
export interface OsSeo {
  title: string;
  description: string;
  keywords?: string;
}

/**
 * Contract every OS folder fulfils with a default export from
 * `src/os/<id>/manifest.tsx`. The core only ever talks to an OS through this,
 * so deleting an OS folder removes it from the BIOS and the router with no
 * other change.
 */
export interface OsManifest {
  id: string;
  /** BIOS menu entry. */
  label: string;
  hint: string;
  /** Position in the BIOS menu (lowest first). */
  order: number;
  /** Path the BIOS boots into. */
  entry: string;
  /** Routes mounted under the root layout. */
  routes: RouteObject[];
  /** SEO for this OS's screens, keyed by exact pathname. */
  seo?: Record<string, OsSeo>;
}

/** Router location state set when an OS is booted from the BIOS. */
export interface BootState {
  fromBios: true;
}

export const BOOT_STATE: BootState = { fromBios: true };

export const isBootState = (state: unknown): state is BootState =>
  typeof state === 'object' && state !== null && (state as BootState).fromBios === true;

const modules = import.meta.glob<{ default: OsManifest }>('../os/*/manifest.tsx', { eager: true });

/** Every OS present under `src/os/`, in BIOS order. */
export const osManifests: OsManifest[] = Object.values(modules)
  .map(mod => mod.default)
  .sort((a, b) => a.order - b.order);
