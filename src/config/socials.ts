import socialsConfig from '../../shared-config/socials.json';

export interface LinksConfig {
  socialLinks: {
    linkedin?: string;
    github?: string;
    upwork?: string;
    instagram?: string;
    facebook?: string;
    whatsapp?: string;
    malt?: string;
    twitter?: string;
  };
  safari: {
    homepage: string;
    searchEngine: string;
  };
}

/**
 * Single source of truth for social/profile links, shared with the Ubuntu
 * portfolio via `shared-config/socials.json`. Edit that file to update both.
 */
export const links: LinksConfig = socialsConfig;
