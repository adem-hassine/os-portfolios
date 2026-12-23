# Windows

The Windows 11-style desktop. Release branch: `release/WinFolio`.

**Flow:** BIOS → `/windows/boot` (Windows logo and spinner) → `/windows/login`
(lock screen; any click or key signs in) → `/windows` (desktop). The boot
screen plays once per page load and every time Windows is booted from the
BIOS. Apps deep-link as `/windows/<appId>`; an unknown app goes to
`/windows/404`. Opening any desktop URL while locked goes to the login page
first, then on to the page that was asked for. "Lock" in the Start or context
menu returns to `/windows/login`.

| Path                                   | What it holds                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `manifest.tsx`                         | BIOS entry, routes and page titles (read by `src/router`)                                  |
| `routes.ts`                            | Windows paths and deep-link helper                                                         |
| `login.tsx`                            | The login page (`/windows/login`)                                                          |
| `index.tsx`                            | Desktop route component; redirects to login while locked                                   |
| `apps.config.ts`                       | The app list: taskbar pins, Start menu, desktop icons                                      |
| `components/windows.tsx`               | Shell root: wallpaper, brightness, lock action                                             |
| `components/screen/`                   | Boot screen, lock screen, taskbar, Start menu, quick settings, calendar, context menu, 404 |
| `components/base/`, `components/util/` | Window frame, desktop icons, flyouts, clock, tray                                          |
| `apps/`                                | Windows-only apps: Home and project details                                                |
| `config/`                              | Strings (`i18n.ts`), lock state, wallpapers, taskbar and Home content                      |
| `store.ts`                             | Open windows, theme mode, brightness                                                       |
| `windows.css`                          | Shell styles                                                                               |

Static files: `public/windows/`.

Shared pieces it uses: about me, projects, contact, terminal, music, 2048,
camera, Edge (Chrome), trash and VS Code from `src/shared/apps/`.

Never import another OS from here; see the isolation rules in the root README.

## Customize this edition

- Edit the common profile, projects, services, social links and SEO in
  `shared-config/` and `.env`. Blank social URLs hide external apps.
- Customize app shortcuts, taskbar pins and Start menu entries in `apps.config.ts`.
  Taskbar layout settings are in `config/taskbar.ts`, and desktop sizing in
  `config/layout.ts`.
- Add wallpapers to `public/windows/wallpapers/` and register them in
  `config/wallpapers.ts`. Adjust shell styles in `windows.css`.
- Home sections live in `apps/home/sections/` and their content layout in
  `config/home.ts`. Windows-specific strings are in `config/i18n.ts`.
- Verify `/windows/boot`, `/windows/login`, `/windows`, taskbar and Start menu,
  project details, lock/unlock and both themes. Run `npm run verify:os-isolation -- windows`.
