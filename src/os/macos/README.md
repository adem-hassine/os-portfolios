# macOS

The macOS-style desktop. Release branch: `release/IPortfolio`.

**Flow:** BIOS → `/macos/boot` (boot animation) → `/macos/login` → `/macos` (desktop).
Apps open as windows and deep-link as `/macos/<appId>`; project details as
`/macos/projects/<projectId>`. `/macos/error` is the blue fatal-error screen.

| Path                             | What it holds                                                                                                        |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `manifest.tsx`                   | BIOS entry, routes and page titles (read by `src/router`)                                                            |
| `routes.ts`                      | macOS paths and deep-link helpers                                                                                    |
| `MacOSLayout.tsx`                | Session state for boot → login → desktop (sleep, restart, shut down)                                                 |
| `layouts/`                       | Screens and apps: boot, login, desktop, home, projects, Safari, FaceTime, terminal, VS Code, launchpad, bin, contact |
| `components/`                    | Desktop chrome: menu bar, dock, app window, desktop icons, wallpaper                                                 |
| `data/`, `constants/`, `config/` | App catalogue, images, Safari bookmarks                                                                              |
| `i18n/`                          | macOS translation namespaces (`common`, `pages`, `safari`), registered by `i18n/register.ts`                         |
| `providers/`, `stores/`          | Open-window state and the dock store                                                                                 |

Static files: `public/macos/`.

Shared pieces it uses: the music player and 2048 from `src/shared/apps/`, and
the `apps` translation namespace in `src/i18n/`.

Never import another OS from here; see the isolation rules in the root README.

## Customize this edition

- Configure common profile, projects, social links, and SEO in `shared-config/`
  and `.env` as described in the root README.
- Edit `data/apps.tsx` to customize the app catalogue and `data/socials.tsx`
  for social app labels. Blank social URLs hide the corresponding entries.
- Edit `constants/appImages.ts` to replace light, dark and login wallpapers.
  The sample wallpapers, service icons and Safari Reddit icon use a hosted CDN.
  Set `VITE_CDN_BASE_URL` to your own asset host, or replace image paths with
  URLs pointing to files under `public/macos/` (for example, `/macos/wallpaper.webp`).
  Service image paths are specified in `shared-config/services.json`.
  The avatar seed tracks your configured profile name.
- Customize Safari bookmarks in `config/safari.ts` and localized interface
  strings in `i18n/`. Adjust desktop window and dock UI in `components/`.
- Verify `/macos/boot`, `/macos/login`, `/macos`, app windows and project detail
  deep links in both English and French. Run `npm run verify:os-isolation -- macos`.
