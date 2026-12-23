import { BinIcon, ContactIcon, FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, MaltIcon, WhatsappIcon } from '@/assets/images';
import { links } from '@/config';
import React from 'react';
import { displayAboutMe } from '@/shared/apps/about-me';
import { displayCamera } from '@/shared/apps/camera';
import { displayChrome } from '@/shared/apps/chrome';
import { displayContact } from '@/shared/apps/contact';
import { displayGame } from '@/shared/apps/game';
import { displayMusic } from '@/shared/apps/music';
import { displayProjects } from '@/shared/apps/projects';
import { displaySettings } from './components/apps/settings';
import { displayTerminal } from '@/shared/apps/terminal';
import { displayTrash } from '@/shared/apps/trash';
import displayVsCode from '@/shared/apps/vscode';

const ProjectsIcon = '/ubuntu/icons/dock/folder.svg';
const TerminalIcon = '/ubuntu/icons/dock/terminal.svg';
const UpworkIcon = '/ubuntu/icons/dock/upwork.svg';
const VSCodeIcon = '/ubuntu/icons/dock/vscode.svg';
const ChromeIcon = '/ubuntu/themes/Yaru/apps/chrome.png';
const CameraIcon = '/ubuntu/icons/camera.svg';
const GameIcon = '/ubuntu/icons/game.svg';
const MusicIcon = '/ubuntu/icons/music.svg';
const ComputerIcon = '/ubuntu/themes/Yaru/system/user-desktop.png';

export interface AppConfig {
  id: string;
  title: string;
  icon: string;
  bgColor: string;
  disabled: boolean;
  favourite: boolean;
  desktop_shortcut: boolean;
  screen: (...args: never[]) => React.ReactNode;
  isExternalApp?: boolean;
  url?: string;
  hidden?: boolean;
}

const { socialLinks } = links;

const appCatalog: AppConfig[] = [
  {
    id: 'about-me',
    title: 'Home',
    icon: '/ubuntu/themes/Yaru/status/cof_orange_hex.svg',
    bgColor: '#E95420',
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayAboutMe,
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: ProjectsIcon,
    bgColor: '#3B4252',
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayProjects,
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: ContactIcon,
    bgColor: '#E95420',
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayContact,
  },
  {
    id: 'trash',
    title: 'Recycle Bin',
    icon: BinIcon,
    bgColor: '#4A4A4A',
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayTrash,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: TerminalIcon,
    bgColor: '#2D2D2D',
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    screen: displayTerminal,
  },
  {
    id: 'vscode',
    title: 'VSCode',
    icon: VSCodeIcon,
    bgColor: '#2C2C32',
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    screen: displayVsCode,
  },
  {
    id: 'chrome',
    title: 'Google Chrome',
    icon: ChromeIcon,
    bgColor: '#2B2B2B',
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayChrome,
  },
  {
    id: 'camera',
    title: 'Camera',
    icon: CameraIcon,
    bgColor: '#2C2C2C',
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayCamera,
  },
  {
    id: 'music',
    title: 'Music',
    icon: MusicIcon,
    bgColor: '#C3C3CC',
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayMusic,
  },
  {
    id: 'game',
    title: '2048',
    icon: GameIcon,
    bgColor: '#3B4252',
    disabled: false,
    favourite: false,
    desktop_shortcut: true,
    screen: displayGame,
  },
  {
    // Easter egg: clicking this icon redirects to the Ubuntu 404 screen
    // (handled in desktop.tsx openApp); it never opens a window.
    id: 'computer',
    title: 'My Computer',
    icon: ComputerIcon,
    bgColor: '#4A4A4A',
    disabled: false,
    favourite: false,
    desktop_shortcut: true,
    screen: () => null,
  },
  {
    id: 'upwork',
    title: 'Upwork',
    icon: UpworkIcon,
    bgColor: '#14A800',
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    isExternalApp: true,
    url: socialLinks.upwork,
    screen: () => null,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    icon: LinkedinIcon,
    bgColor: '#0A66C2',
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    isExternalApp: true,
    url: socialLinks.linkedin,
    screen: () => null,
  },
  {
    id: 'github',
    title: 'GitHub',
    icon: GithubIcon,
    bgColor: '#24292F',
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    isExternalApp: true,
    url: socialLinks.github,
    screen: () => null,
  },
  {
    id: 'whatsapp',
    title: 'Whatsapp',
    icon: WhatsappIcon,
    bgColor: '#25D366',
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    isExternalApp: true,
    url: socialLinks.whatsapp,
    screen: () => null,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    icon: InstagramIcon,
    bgColor: 'linear-gradient(45deg, #F58529, #DD2A7B, #8134AF, #515BD4)',
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    isExternalApp: true,
    url: socialLinks.instagram,
    screen: () => null,
  },
  {
    id: 'malt',
    title: 'Malt',
    icon: MaltIcon,
    bgColor: '#FC5757',
    disabled: false,
    favourite: false,
    desktop_shortcut: false,
    isExternalApp: true,
    url: socialLinks.malt,
    screen: () => null,
  },
  {
    id: 'facebook',
    title: 'Facebook',
    icon: FacebookIcon,
    bgColor: '#1877F2',
    disabled: false,
    favourite: false,
    desktop_shortcut: false,
    isExternalApp: true,
    url: socialLinks.facebook,
    screen: () => null,
  },
  {
    id: 'settings',
    bgColor: '#1877F2',
    title: 'Settings',
    icon: '/ubuntu/themes/Yaru/apps/gnome-control-center.png',
    disabled: false,
    favourite: false,
    desktop_shortcut: false,
    hidden: true,
    screen: displaySettings,
  },
];

const apps = appCatalog.filter(app => !app.isExternalApp || Boolean(app.url));

export default apps;
