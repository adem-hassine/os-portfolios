import profile from '@shared-config/profile.json';

/**
 * Identity and contact details shown across the Windows shell (the greeter,
 * the Start menu account row, the Home window).
 *
 * Single source of truth: `shared-config/profile.json` at the repo root, which
 * every OS shell reads independently.
 */
export default profile;
