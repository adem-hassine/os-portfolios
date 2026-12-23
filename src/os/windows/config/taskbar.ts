/**
 * Taskbar chrome from the design: the system buttons (Start, Search, Task view)
 * and the tray glyphs. These are separate from `apps.config` on purpose — they
 * belong to the shell, not to any app window.
 *
 * Every glyph here is a flat black PNG drawn for the light acrylic bar; over the
 * dark wallpaper the taskbar inverts them (see `taskbar.tsx`).
 */
const BASE = '/windows/icons/taskbar';

export const TASKBAR_ICONS = {
  start: `${BASE}/start.png`,
  search: `${BASE}/search.png`,
  taskView: `${BASE}/task-view.png`,
  weather: `${BASE}/weather.png`,
  chevron: `${BASE}/chevron.png`,
  wifi: `${BASE}/wifi.png`,
  speaker: `${BASE}/speaker.png`,
  battery: `${BASE}/battery.png`,
} as const;

/**
 * Taskbar-only icon overrides. The design gives the pinned apps their real
 * Windows counterparts (Chat, File Explorer, Edge) while the desktop and Start
 * menu keep the portfolio's own artwork, so the swap lives here rather than in
 * `apps.config`.
 */
export const TASKBAR_APP_ICONS: Record<string, string> = {
  contact: `${BASE}/chat.png`,
  projects: `${BASE}/file-explorer.png`,
  chrome: `${BASE}/edge.png`,
};

/**
 * Left-to-right order of the pinned app buttons, as laid out in the design
 * (Chat, File Explorer, Edge). Which apps are pinned stays in `apps.config`
 * (`taskbar: true`); this only fixes their order. Anything pinned but missing
 * here falls in behind, in config order.
 */
export const TASKBAR_PINNED_ORDER = ['contact', 'projects', 'chrome'];
