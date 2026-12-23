import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, MaltIcon, TwitterIcon, UpworkIcon, WhatsappIcon } from '@/assets/images';
import { cdn } from '@/shared/utils/cdn';
import { links } from '@/config/socials.ts';

const redditSiteIcon   = cdn('safari/sites/reddit.svg');

type SocialLinkKey = keyof typeof links.socialLinks;

export interface SiteData {
  id: string;
  title: string;
  img?: string;
  link: string;
  inner?: boolean; // true for iframe, false for external link
}

export interface SiteSectionData {
  title: string;
  sites: SiteData[];
}

export interface WebsitesConfig {
  favorites: SiteSectionData;
  freq: SiteSectionData;
}

const favoriteSite = (site: Omit<SiteData, 'id' | 'link'> & { id: SocialLinkKey }): SiteData | null => {
  const link = links.socialLinks[site.id];

  return link ? { ...site, link } : null;
};

const hasSite = (site: SiteData | null): site is SiteData => Boolean(site);

export const websites: WebsitesConfig = {
  favorites: {
    title: 'Favorites',
    sites: [
      favoriteSite({
        id: 'github',
        title: 'GitHub',
        img: GithubIcon,
        inner: false,
      }),
      favoriteSite({
        id: 'linkedin',
        title: 'LinkedIn',
        img: LinkedinIcon,
        inner: false,
      }),
      favoriteSite({
        id: 'upwork',
        title: 'Upwork',
        img: UpworkIcon,
        inner: false,
      }),
      favoriteSite({
        id: 'malt',
        title: 'Malt',
        img: MaltIcon,
        inner: false,
      }),
      favoriteSite({
        id: 'whatsapp',
        title: 'WhatsApp',
        img: WhatsappIcon,
        inner: false,
      }),
      favoriteSite({
        id: 'instagram',
        title: 'Instagram',
        img: InstagramIcon,
        inner: false,
      }),
      favoriteSite({
        id: 'twitter',
        title: 'Twitter',
        img: TwitterIcon,
        inner: false,
      }),
      favoriteSite({
        id: 'facebook',
        title: 'Facebook',
        img: FacebookIcon,
        inner: false,
      }),
    ].filter(hasSite),
  },
  freq: {
    title: 'Frequently Visited',
    sites: [
      {
        id: 'google',
        title: 'Google',
        img: 'https://www.google.com/favicon.ico',
        link: 'https://www.google.com',
        inner: false,
      },
      {
        id: 'reddit',
        title: 'Reddit',
        img: redditSiteIcon,
        link: 'https://www.reddit.com',
        inner: false,
      },
    ],
  },
};

export const wallpapers = {
  light: {
    src: cdn('wallpaper-light.webp'),
    position: 'center top',
  },
  dark: {
    src: cdn('wallpaper-dark.webp'),
    position: 'center center',
  },
};
