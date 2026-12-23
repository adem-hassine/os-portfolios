# Freelancer Portfolio

A portfolio that looks like a desktop operating system. Visitors boot into a
macOS, Ubuntu or Windows desktop and open the portfolio as apps: about me,
projects, contact, terminal, music and so on.

Built with React 19, TypeScript, Vite, React Router 7, Tailwind/UnoCSS and
i18next (English and French).

## Getting started

Requires Node `v23.5.0` (see `.nvmrc`).

```bash
npm ci
cp .env.example .env   # then fill in your details
npm run dev
```

| Command                                      | What it does                                                                                          |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `npm run dev`                                | Start the Vite dev server                                                                             |
| `npm run build`                              | Type-check and build for production into `dist/`                                                      |
| `npm run preview`                            | Serve the production build locally                                                                    |
| `npm run lint`                               | ESLint, including the OS isolation rule (see below)                                                   |
| `npm run prettier:check` / `prettier:format` | Check / apply formatting                                                                              |
| `npm run verify:os-isolation`                | Build every OS on its own (see below)                                                                 |
| `npm run release -- <name>`                  | Cut or update a release branch (see below)                                                            |
| `npm run docker:*`                           | Docker dev/prod workflows (`build-dev`, `run-dev`, `build-prod`, `run-prod`, `stop`, `clean`, `logs`) |

## Configuration

- **Your content** lives in `shared-config/*.json` (profile, projects,
  services, certifications, testimonials, FAQ, socials). Every OS reads the
  same files.
- **Site settings** are `VITE_*` environment variables. `.env.example` lists
  them: site name, URL, SEO/Open Graph tags, and feature flags such as
  `VITE_ENABLE_I18N`.

## Project structure

Each operating system lives in its own folder and can be deleted on its own.

```
src/
  os/
    macos/          macOS desktop (boot, login, desktop, Safari, FaceTime, …)
    ubuntu/         Ubuntu desktop
    windows/        Windows 11 desktop
  shared/
    apps/           apps used by more than one OS (about me, projects, contact,
                    terminal, music, 2048, camera, …)
    components/     generic UI (error boundary, spinner, update toast, icons)
    i18n/           shared language helpers
    hooks/ services/ utils/
  layouts/          core screens: BIOS picker, 404, offline
  router/           builds the routes from the OS manifests
  routes/           root layout (theme, audio, language, SEO)
  providers/ stores/ config/ i18n/ assets/ utils/   shared core
public/
  macos/ ubuntu/ windows/   static files used by one OS only
  shared/                   static files used by more than one OS
  images/ sounds/ sw.js     core assets and the service worker
shared-config/              portfolio content (JSON)
scripts/                    release and isolation checks
```

### How an OS plugs in

Every OS folder has a `manifest.tsx` whose default export describes it: its
BIOS label, the path it boots into, its routes and its page titles. The router
discovers manifests automatically (`src/router/os-registry.ts`), so the core
never imports an OS directly.

- **Several OS folders present:** `/` shows the BIOS picker.
- **One OS folder present:** `/` boots straight into it.

| OS      | Boots into      | Routes                                                                                                 |
| ------- | --------------- | ------------------------------------------------------------------------------------------------------ |
| macOS   | `/macos/boot`   | `/macos/boot`, `/macos/login`, `/macos`, `/macos/:appId`, `/macos/projects/:projectId`, `/macos/error` |
| Ubuntu  | `/ubuntu/boot`  | `/ubuntu/boot`, `/ubuntu/login`, `/ubuntu`, `/ubuntu/:appId`, `/ubuntu/error`                          |
| Windows | `/windows/boot` | `/windows/boot`, `/windows/login`, `/windows`, `/windows/:appId`, `/windows/404`                       |

The core owns `/` (BIOS), `/offline` and the catch-all 404.

### Isolation rules

So that any OS folder can be deleted without breaking the rest:

1. Code outside `src/os/` never imports from `src/os/`.
2. An OS never imports from another OS. Code two OSes need goes in
   `src/shared/` (and static files in `public/shared/`).
3. An OS keeps its own static files in `public/<os>/`.

They are enforced:

- `npm run lint` fails on an import that breaks rules 1 or 2.
- `npm run verify:os-isolation` covers all three: it copies the project once per OS, deletes every
  other OS folder (`src/os/<id>` and `public/<id>`), then checks asset paths,
  type-checks and builds. Pass OS names to check only some:
  `npm run verify:os-isolation -- windows`.

### Adding an OS

1. Create `src/os/<id>/` with a `manifest.tsx` (copy an existing one) and a
   `routes.ts` for its paths.
2. Put its static files in `public/<id>/`.
3. Reuse apps from `src/shared/apps/`; anything new that another OS will also
   need goes there too.
4. Run `npm run lint` and `npm run verify:os-isolation`.

## Customize your portfolio

1. Update `shared-config/profile.json` with your own name, email, experience,
   skills, avatar, and résumé URL. Place your résumé and images in `public/`
   and use root-relative URLs (for example, `/shared/profile/resume.pdf`).
2. Edit the projects, services, testimonials, certifications, and FAQ JSON
   files to replace the demonstration content with your own work.
3. Set your social URLs in `shared-config/socials.json`. Leave unused links
   empty to hide them. Set `safari.homepage` and `profile.codeRepoUrl` as needed.
4. Copy `.env.example` to `.env` and set your branding, domain, and social
   preview metadata. Restart the dev server after changing environment values.
5. Follow the customization guide for the OS you purchased:
   `src/os/<os>/README.md`. In a single-OS release, only that edition's
   guide is present.
6. Run `npm run lint`, `npm run verify:os-isolation`, and `npm run build`.
   Deploy the `dist/` folder to a static host configured to serve `index.html`
   for client-side routes. Environment variables must be set at build time.

The template includes demonstration content and uses external services for
some images, avatars, embedded music and browser apps. Replace demo media
with your own assets and review the redistribution permissions for included
third-party fonts, sounds, icons, operating-system branding and images before
commercial distribution. The macOS guide explains its image hosting settings.

## Branches and releases

| Branch                  | Purpose                                           |
| ----------------------- | ------------------------------------------------- |
| `main`                  | Integration branch with every OS                  |
| `feat/{name}-portfolio` | A customized portfolio                            |
| `release/macos`         | macOS desktop only                                |
| `release/ubuntu`        | Ubuntu desktop only                               |
| `release/windows`       | Windows desktop only                              |
| `release/all`           | All three desktops, with the BIOS picker          |

Commit subjects start with `common -`, `macos -`, `ubuntu -`, or `windows -`
according to the affected component. Shared source, settings, and assets
belong in the common commits. Each edition has its own source, assets and
customization guide.

From the integration branch, regenerate release snapshots after changes:

```bash
npm run release -- macos
npm run release -- --all
npm run release -- windows --from feat/example-portfolio
```

The script uses a temporary worktree, removes other OS folders, checks assets,
type-checks, and builds before updating the selected release branch. It commits
only changed release content on top of that release's previous commit, keeping
other editions out of the single-OS history. An absent branch starts with its
own verified snapshot. The script never pushes.

For distribution, export the desired branch as source files, for example:

```bash
git archive --format=zip --output=portfolio-macos.zip release/macos
```

The archive contains the tracked template files without repository history,
local environment settings, or installed dependencies.
