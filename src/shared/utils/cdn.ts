/**
 * Sirv CDN URL builder for the freelancer portfolio.
 *
 * All images are served from the Sirv `portfolio/freelancer` folder.
 * Sirv optimisation params can be appended directly to the path:
 *   cdn('wallpaper-light.webp?w=1920&progressive=true')
 */
const CDN_BASE = (import.meta.env.VITE_CDN_BASE_URL || 'https://portfolios.sirv.com/portfolio/freelancer').replace(/\/$/, '');

export const cdn = (path: string): string =>
  /^(https?:\/\/|\/)/i.test(path) ? path : `${CDN_BASE}/${path}`;
