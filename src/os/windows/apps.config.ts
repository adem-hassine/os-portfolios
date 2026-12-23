import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, MaltIcon, UpworkIcon, WhatsappIcon } from '@/assets/images';
import { links } from '@/config';
import type React from 'react';
import { useWindowsStore } from './store';
// The app *content* is shared across every OS shell — only the chrome around it
// differs. These screens are Tailwind/container-query based and theme-neutral,
// so they drop straight into a Windows window.
import { displayAboutMe } from '@/shared/apps/about-me';
import { displayCamera } from '@/shared/apps/camera';
import { displayChrome } from '@/shared/apps/chrome';
import { displayContact } from '@/shared/apps/contact';
import { displayGame } from '@/shared/apps/game';
import { displayMusic } from '@/shared/apps/music';
import { displayProjects } from '@/shared/apps/projects';
import { displayTerminal } from '@/shared/apps/terminal';
import { displayTrash } from '@/shared/apps/trash';
import displayVsCode from '@/shared/apps/vscode';
// The Windows-only landing page — sidebar navigation plus the home sections.
import { displayHome } from './apps/home';
import { displayProjectDetails } from './apps/project-details';

export interface WindowsAppConfig {
  id: string;
  title: string;
  icon: string;
  /** Shown on the desktop icon grid. */
  desktop_shortcut: boolean;
  /** Pinned to the taskbar (always visible, even when closed). */
  taskbar: boolean;
  /** Shown in the Start menu's "Pinned" grid. */
  pinned: boolean;
  /** Receives the opening window's `params` — see `OpenAppOptions` in the store. */
  screen: (params?: Record<string, string>) => React.ReactNode;
  /**
   * How much chrome the window frame draws around this app.
   *
   * `portfolio` is the full navigation shell — the shared sidebar plus the
   * browser-style header with back/forward and search. `app` (the default) is
   * for standalone tools like Terminal, Camera or 2048, which have no sections
   * to navigate and just get the title and window buttons.
   */
  chrome?: 'portfolio' | 'app';
  /**
   * Which shared-sidebar row this window lights up. Only meaningful alongside
   * `chrome: 'portfolio'`.
   */
  sidebarSection?: string;
  /** External apps open a new browser tab instead of a window. */
  isExternalApp?: boolean;
  url?: string;
}

const ICON = '/windows/icons';

const { socialLinks } = links;

/** The Windows desktop has no folder creation, so the terminal's addFolder is inert. */
const NOOP = () => {};

const appCatalog: WindowsAppConfig[] = [
  {
    id: 'project-details',
    title: 'Project Details',
    icon: `${ICON}/file_explorer.webp`,
    // Opened from a project card rather than launched directly, so it stays off
    // the desktop, the taskbar and the Start menu.
    desktop_shortcut: false,
    taskbar: false,
    pinned: false,
    screen: displayProjectDetails,
    chrome: 'portfolio',
    sidebarSection: 'projects',
  },
  {
    id: 'home',
    title: 'Home',
    icon: `${ICON}/home.png`,
    desktop_shortcut: true,
    // Left off the taskbar so its pinned row stays the three the design shows.
    taskbar: false,
    pinned: true,
    screen: displayHome,
    chrome: 'portfolio',
    sidebarSection: 'home',
  },
  {
    id: 'about-me',
    title: 'About Me',
    icon: `${ICON}/user-folder.png`,
    desktop_shortcut: true,
    taskbar: false,
    pinned: true,
    screen: displayAboutMe,
    chrome: 'portfolio',
    sidebarSection: 'about',
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: `${ICON}/file_explorer.webp`,
    desktop_shortcut: true,
    taskbar: true,
    pinned: true,
    screen: displayProjects,
    chrome: 'portfolio',
    sidebarSection: 'projects',
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: `${ICON}/icons8-your-help.svg`,
    desktop_shortcut: true,
    taskbar: true,
    pinned: true,
    screen: displayContact,
    chrome: 'portfolio',
    sidebarSection: 'contact',
  },
  {
    id: 'chrome',
    title: 'Microsoft Edge',
    icon: `${ICON}/icons8-microsoft-edge.svg`,
    desktop_shortcut: true,
    taskbar: true,
    pinned: true,
    screen: displayChrome,
  },
  {
    id: 'vscode',
    title: 'VS Code',
    icon: `${ICON}/vscode.svg`,
    desktop_shortcut: false,
    taskbar: false,
    pinned: true,
    screen: displayVsCode,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: `${ICON}/icons8-windows-10.svg`,
    desktop_shortcut: false,
    taskbar: false,
    pinned: true,
    // The terminal takes (addFolder, openApp). The Windows shell has no desktop
    // folder creation, so addFolder is a no-op; openApp goes straight to the
    // window store so `open <app>` works from the terminal.
    screen: () => displayTerminal(NOOP, id => useWindowsStore.getState().openApp(id)),
  },
  {
    id: 'music',
    title: 'Media Player',
    icon: `${ICON}/icons8-microsoft-groove.svg`,
    desktop_shortcut: true,
    taskbar: false,
    pinned: true,
    screen: displayMusic,
  },
  {
    id: 'camera',
    title: 'Camera',
    icon: `${ICON}/icons8-photos.svg`,
    desktop_shortcut: true,
    taskbar: false,
    pinned: true,
    screen: displayCamera,
  },
  {
    id: 'game',
    title: '2048',
    icon: `${ICON}/icons8-microsoft-solitaire-collection.svg`,
    desktop_shortcut: true,
    taskbar: false,
    pinned: true,
    screen: displayGame,
  },
  {
    id: 'trash',
    title: 'Recycle Bin',
    icon: `${ICON}/recycle-bin-empty.png`,
    desktop_shortcut: true,
    taskbar: false,
    pinned: false,
    screen: displayTrash,
  },
  {
    id: 'computer',
    title: 'This PC',
    icon: `${ICON}/this_pc.webp`,
    desktop_shortcut: true,
    taskbar: false,
    pinned: false,
    // Easter egg, matching the Ubuntu desktop: opens the 404 screen rather
    // than a window (handled in desktop.tsx).
    screen: () => null,
  },
  {
    id: 'github',
    title: 'GitHub',
    icon: GithubIcon,
    desktop_shortcut: false,
    taskbar: false,
    pinned: true,
    isExternalApp: true,
    url: socialLinks.github,
    screen: () => null,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    icon: LinkedinIcon,
    desktop_shortcut: false,
    taskbar: false,
    pinned: true,
    isExternalApp: true,
    url: socialLinks.linkedin,
    screen: () => null,
  },
  {
    id: 'upwork',
    title: 'Upwork',
    icon: UpworkIcon,
    desktop_shortcut: false,
    taskbar: false,
    pinned: true,
    isExternalApp: true,
    url: socialLinks.upwork,
    screen: () => null,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    icon: WhatsappIcon,
    desktop_shortcut: false,
    taskbar: false,
    pinned: false,
    isExternalApp: true,
    url: socialLinks.whatsapp,
    screen: () => null,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    icon: InstagramIcon,
    desktop_shortcut: false,
    taskbar: false,
    pinned: false,
    isExternalApp: true,
    url: socialLinks.instagram,
    screen: () => null,
  },
  {
    id: 'malt',
    title: 'Malt',
    icon: MaltIcon,
    desktop_shortcut: false,
    taskbar: false,
    pinned: false,
    isExternalApp: true,
    url: socialLinks.malt,
    screen: () => null,
  },
  {
    id: 'facebook',
    title: 'Facebook',
    icon: FacebookIcon,
    desktop_shortcut: false,
    taskbar: false,
    pinned: false,
    isExternalApp: true,
    url: socialLinks.facebook,
    screen: () => null,
  },
];

const apps = appCatalog.filter(app => !app.isExternalApp || Boolean(app.url));

/** Lookup by id — used by the taskbar, Start menu and window chrome. */
export const appsById = new Map(apps.map(app => [app.id, app]));

export default apps;
