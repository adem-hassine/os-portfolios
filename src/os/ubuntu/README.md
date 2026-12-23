# Ubuntu

The Ubuntu (GNOME)-style desktop. Release branch: `release/KernelFolio`.

**Flow:** BIOS → `/ubuntu/boot`: boot splash (Ubuntu logo and dots) →
`/ubuntu/login` lock screen (any click or key unlocks) → `/ubuntu` desktop.
Apps deep-link as `/ubuntu/<appId>`.
Shutting down from the top bar shows a power button that boots it again.

| Path                           | What it holds                                                             |
| ------------------------------ | ------------------------------------------------------------------------- |
| `manifest.tsx`                 | BIOS entry, routes (read by `src/router`)                                 |
| `routes.ts`                    | Ubuntu paths and deep-link helper                                         |
| `index.tsx`                    | Route component; syncs the open app with the URL                          |
| `apps.config.ts`               | The app list: dock favourites, desktop shortcuts, which screen each opens |
| `components/ubuntu.tsx`        | Shell root: boot, lock, shutdown, wallpaper                               |
| `components/screen/`           | Boot splash, lock screen, top bar, dock, desktop, app grid                |
| `components/base/`             | Window frame and dock items                                               |
| `components/apps/settings.tsx` | The Ubuntu-only Settings app (wallpaper picker)                           |
| `config/`                      | Wallpapers and calendar                                                   |
| `ubuntu.css`                   | Shell styles                                                              |

Static files: `public/ubuntu/`.

Most apps (about me, projects, contact, terminal, music, 2048, camera, Chrome,
trash, VS Code) and the string table live in `src/shared/apps/` because
Windows uses them too.

Never import another OS from here; see the isolation rules in the root README.

## Customize this edition

- Edit common profile, projects, social links and SEO in `shared-config/` and
  `.env`. Blank social URLs hide the corresponding external apps.
- Edit `apps.config.ts` to choose desktop shortcuts, dock favorites and apps.
- Add your wallpapers to `public/ubuntu/images/wallpapers/` and register them
  in `config/wallpapers.ts`. Configure calendar examples in `config/calendar.ts`.
- Configure the résumé URL in `shared-config/profile.json` and provide your own
  PDF under `public/` if you want to enable the download.
- Adjust shell colors and styles in `ubuntu.css`, and shared app translations in
  `src/i18n/apps/`.
- Verify `/ubuntu/boot`, `/ubuntu/login`, `/ubuntu`, app deep links, wallpaper
  settings and shutdown/reboot. Run `npm run verify:os-isolation -- ubuntu`.
