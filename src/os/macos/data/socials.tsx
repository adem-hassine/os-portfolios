import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, MaltIcon, TwitterIcon, UpworkIcon, WhatsappIcon } from '@/assets/images';
import { links } from '@/config';
import type { JSX } from 'react';

export type AppCategory = 'social' | 'portfolio' | 'macos' | 'separator' | 'hidden_app';

export interface AppsData {
  id: string;
  title: string;
  supported: boolean;
  img: string;
  show?: boolean;
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  aspectRatio?: number;
  x?: number;
  y?: number;
  content?: JSX.Element;
  description: string;
  keywords: string[];
  link?: string;
  withSidebar?: boolean;
  sidebarIcon?: string;
  sidebarLabel?: string;
  category: AppCategory;
  zIndex?: number;
}

const { socialLinks } = links;

export const socials: AppsData[] = [
  {
    id: 'upwork',
    title: 'Upwork',
    supported: Boolean(socialLinks.upwork),
    category: 'social',
    link: socialLinks.upwork,
    description: 'Professional freelancing platform profile',
    keywords: ['freelance', 'work', 'hire', 'professional'],
    sidebarIcon: 'up',
    sidebarLabel: 'Hire on Upwork',
    img: UpworkIcon,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    supported: Boolean(socialLinks.linkedin),
    sidebarLabel: 'LinkedIn Profile',
    keywords: ['professional', 'network', 'career', 'business'],
    description: 'Professional networking and career profile',
    sidebarIcon: 'linkedin',
    category: 'social',
    link: socialLinks.linkedin,
    img: LinkedinIcon,
  },
  {
    id: 'github',
    title: 'Github',
    supported: Boolean(socialLinks.github),
    description: 'Code repositories and development projects',
    keywords: ['code', 'development', 'projects', 'repositories'],
    sidebarLabel: 'GitHub Projects',
    sidebarIcon: 'github',
    category: 'social',
    link: socialLinks.github,
    img: GithubIcon,
  },
  {
    id: 'malt',
    title: 'Malt',
    supported: Boolean(socialLinks.malt),
    description: 'European freelancing platform profile',
    keywords: ['freelance', 'work', 'hire', 'professional'],
    sidebarLabel: 'Hire On Malt',
    sidebarIcon: 'about',
    category: 'social',
    link: socialLinks.malt ?? '',
    img: MaltIcon,
  },
  {
    id: 'whatsapp',
    title: 'Whatsapp',
    supported: Boolean(socialLinks.whatsapp),
    sidebarLabel: 'Send message',
    keywords: ['contact', 'message', 'communication'],
    description: 'Instant messaging and communication',
    sidebarIcon: 'whatsapp',
    category: 'social',
    link: socialLinks.whatsapp,
    img: WhatsappIcon,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    supported: Boolean(socialLinks.instagram),
    sidebarLabel: 'Instagram Profile',
    description: 'Personal photos and creative content',
    keywords: ['photos', 'creative', 'content', 'personal'],
    sidebarIcon: 'inst',
    category: 'social',
    link: socialLinks.instagram ?? '',
    img: InstagramIcon,
  },
  {
    id: 'twitter',
    title: 'Twitter',
    supported: Boolean(socialLinks.twitter),
    sidebarLabel: 'Twitter Profile',
    description: 'Social updates and public profile',
    keywords: ['social', 'updates', 'profile', 'network'],
    category: 'social',
    sidebarIcon: 'twitter',
    link: socialLinks.twitter ?? '',
    img: TwitterIcon,
  },
  {
    id: 'facebook',
    title: 'Facebook',
    sidebarIcon: 'facebook',
    sidebarLabel: 'Check profile',
    description: 'Personal photos and creative content',
    keywords: ['photos', 'creative', 'content', 'personal'],
    show: false,
    supported: Boolean(socialLinks.facebook),
    category: 'social',
    link: socialLinks.facebook ?? '',
    img: FacebookIcon,
  },
];
