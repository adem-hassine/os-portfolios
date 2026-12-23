/**
 * Static configuration for the Home window: the sidebar's navigation, the
 * artwork it uses, and the location card's reading.
 */
const ICON = '/windows/home/icons';

export const HOME_ICONS = {
  download: `${ICON}/download.png`,
  settings: `${ICON}/settings.png`,
  theme: `${ICON}/theme.png`,
  sun: `${ICON}/sun.png`,
} as const;

/** Illustration heading the Projects section. */
export const PROJECTS_HERO = '/windows/home/projects-hero.webp';

/**
 * The Projects filter bar. `type` matches the `type` field in
 * `shared-config/projects.json`; `null` is the "All" pill. A category with no
 * projects still shows — the bar is part of the design, and adding a project of
 * that type is all it takes to fill it.
 */
export interface ProjectFilter {
  id: string;
  labelKey: string;
  type: string | null;
}

export const PROJECT_FILTERS: ProjectFilter[] = [
  { id: 'all', labelKey: 'projects.all', type: null },
  { id: 'web', labelKey: 'projects.web', type: 'WEB' },
  { id: 'api', labelKey: 'projects.api', type: 'API' },
  { id: 'devops', labelKey: 'projects.devops', type: 'DEVOPS' },
  { id: 'dashboard', labelKey: 'projects.dashboard', type: 'DASHBOARD' },
];

export interface HomeSection {
  id: string;
  /** i18n key for the label. */
  labelKey: string;
  icon: string;
}

/** The main navigation, in the order the design lists it. */
export const HOME_SECTIONS: HomeSection[] = [
  { id: 'home', labelKey: 'home.nav.home', icon: `${ICON}/home.png` },
  { id: 'about', labelKey: 'home.nav.about', icon: `${ICON}/about.png` },
  { id: 'projects', labelKey: 'home.nav.projects', icon: `${ICON}/projects.png` },
  { id: 'experience', labelKey: 'home.nav.experience', icon: `${ICON}/experience.png` },
  { id: 'skills', labelKey: 'home.nav.skills', icon: `${ICON}/skills.png` },
  { id: 'services', labelKey: 'home.nav.services', icon: `${ICON}/services.png` },
  { id: 'blog', labelKey: 'home.nav.blog', icon: `${ICON}/blog.png` },
  { id: 'contact', labelKey: 'home.nav.contact', icon: `${ICON}/contact.png` },
];

export interface HomeShortcut {
  id: string;
  label: string;
  icon: string;
  /** Which `socialLinks` entry to open; `email` falls back to a mailto. */
  linkKey: 'github' | 'linkedin' | 'twitter' | 'email';
}

export const HOME_SHORTCUTS: HomeShortcut[] = [
  { id: 'github', label: 'GitHub', icon: `${ICON}/github.png`, linkKey: 'github' },
  { id: 'linkedin', label: 'LinkedIn', icon: `${ICON}/linkedin.png`, linkKey: 'linkedin' },
  { id: 'twitter', label: 'Twitter', icon: `${ICON}/twitter.png`, linkKey: 'twitter' },
  { id: 'email', label: 'Email', icon: `${ICON}/email.png`, linkKey: 'email' },
];

/**
 * The location card. Static for the same reason the taskbar's widget is: there
 * is no weather backend, and a decorative card doesn't justify asking a visitor
 * for their location. `day` keys map to `home.day.*` translations.
 */
export const HOME_WEATHER = {
  temperature: 24,
  conditionKey: 'home.weather.sunny',
  forecast: [
    { day: 'thu', icon: 'sun', high: 24 },
    { day: 'fri', icon: 'rain', high: 26 },
    { day: 'sat', icon: 'rain', high: 22 },
    { day: 'sun', icon: 'cloud', high: 23 },
  ],
} as const;

export type ForecastIcon = (typeof HOME_WEATHER.forecast)[number]['icon'];

/** Artwork and glyphs for the Contact section. */
const CONTACT = '/windows/contact';

export const CONTACT_ART = {
  hero: `${CONTACT}/getintouch.png`,
  availability: `${CONTACT}/available-background.png`,
} as const;

export interface ContactMethod {
  id: string;
  /** i18n key for the small label above the value. */
  labelKey: string;
  icon: string;
  /**
   * The icon tile's hue. Written as literal colours rather than utility
   * classes: the project runs Tailwind and UnoCSS side by side, and UnoCSS's
   * `bg-gradient-*` rule shadows Tailwind's, so a class-built gradient renders
   * as nothing here.
   */
  tint: { from: string; to: string; ring: string };
  /** Which `socialLinks` entry backs the card; `email` and `location` are read
   *  from the profile instead. */
  source: 'email' | 'location' | 'github' | 'linkedin';
}

/**
 * The four cards of the Contact grid, in the order the design lists them. The
 * values themselves come from `shared-config/` at render time so the section
 * never carries a second copy of the contact details.
 */
export const CONTACT_METHODS: ContactMethod[] = [
  {
    id: 'email',
    labelKey: 'contact.email',
    icon: `${CONTACT}/icons/email.png`,
    tint: { from: '#10b981', to: '#047857', ring: 'rgba(52, 211, 153, 0.35)' },
    source: 'email',
  },
  {
    id: 'linkedin',
    labelKey: 'contact.linkedin',
    icon: `${CONTACT}/icons/linkedin.png`,
    tint: { from: '#0ea5e9', to: '#1d4ed8', ring: 'rgba(56, 189, 248, 0.35)' },
    source: 'linkedin',
  },
  {
    id: 'github',
    labelKey: 'contact.github',
    icon: `${CONTACT}/icons/github.png`,
    tint: { from: '#f43f5e', to: '#be185d', ring: 'rgba(251, 113, 133, 0.35)' },
    source: 'github',
  },
  {
    id: 'location',
    labelKey: 'contact.location',
    icon: `${CONTACT}/icons/localisation.png`,
    tint: { from: '#8b5cf6', to: '#7e22ce', ring: 'rgba(167, 139, 250, 0.35)' },
    source: 'location',
  },
];
