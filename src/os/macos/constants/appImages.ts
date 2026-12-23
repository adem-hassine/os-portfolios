import { cdn } from '@/shared/utils/cdn';
import profile from '@shared-config/profile.json';

const dicebear = (style: string, seed: string, params: Record<string, string> = {}): string => {
  const query = new URLSearchParams({ seed, ...params }).toString();
  return `https://api.dicebear.com/9.x/${style}/svg?${query}`;
};

const PROFILE_SEED = profile.name;

export const appImages = {
  wallpapers: {
    light: {
      src: cdn('wallpaper-light.webp'),
      position: 'center top',
      overlay: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(148,163,184,0.14) 100%)',
      filter: 'saturate(1.06) contrast(1.04)',
    },
    dark: {
      src: cdn('wallpaper-dark.webp'),
      position: 'center center',
      overlay: 'linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(2,6,23,0.22) 100%)',
      filter: 'saturate(1.02) contrast(1.02)',
    },
    loginBg: cdn('wallpaper-image.webp'),
  },
  profile: dicebear('avataaars', PROFILE_SEED, {
    backgroundColor: 'b6e3f4,c0aede,d1d4f9',
    radius: '50',
  }),
  sidebar: dicebear('avataaars', PROFILE_SEED, {
    backgroundColor: '8A9AD6',
    radius: '20',
  }),
} as const;
