import { WallpaperBackground } from '@/os/macos/components';
import { appImages } from '@/os/macos/constants/appImages.ts';
import apps from '@/os/macos/data/apps';
import { localizeApps } from '@/os/macos/i18n/localizeApps';
import { useWindows } from '@/os/macos/providers/WindowContext';
import { MACOS_ROUTES } from '@/os/macos/routes';
import { useTheme } from '@/providers/ThemeProvider';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface LaunchpadProps {
  show: boolean;
  toggleLaunchpad: (target: boolean) => void;
  open?: (id: string) => void; // optional — useWindows is the source of truth
  setError: (error: boolean) => void;
}

export default function Launchpad({ show, toggleLaunchpad, open, setError }: LaunchpadProps) {
  const [searchText, setSearchText] = useState('');
  const { t } = useTranslation('apps');
  const { resolvedTheme } = useTheme();
  const wallpaper = appImages.wallpapers[resolvedTheme];
  const navigate = useNavigate();
  const { openWindow } = useWindows();
  const localizedApps = useMemo(() => localizeApps(apps, t), [t]);

  const handleAppClick = (appId: string) => {
    // Open the window via context (works from anywhere)
    openWindow(appId);
    // Also notify DesktopLayout to update title etc.
    if (open) open(appId);
    toggleLaunchpad(false);
  };

  const search = () => {
    if (searchText === '') {
      return localizedApps
        .filter(app => app.supported)
        .filter(app => app.category !== 'hidden_app')
        .filter(app => app.category !== 'separator');
    }
    const text = searchText.toLowerCase();
    return localizedApps
      .filter(app => app.supported)
      .filter(app => app.category !== 'hidden_app')
      .filter(item => item.category !== 'separator' && (item.title.toLowerCase().includes(text) || item.id.toLowerCase().includes(text)));
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="z-30 fixed inset-0 w-full h-full overflow-hidden"
          id="launchpad"
          onClick={() => toggleLaunchpad(false)}
        >
          <WallpaperBackground wallpaper={wallpaper} themeKey={resolvedTheme} />
          <div className="w-full h-full absolute pt-14 bg-gray-900/30 backdrop-blur-2xl">
            {/* Search Bar */}
            <div className="flex justify-center pt-24 pb-10">
              <div
                className="flex items-center h-12 w-full max-w-md bg-white/10 backdrop-blur-md rounded-xl border border-white/15 shadow-lg"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-center w-12 h-12">
                  <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  className="flex-1 bg-transparent pr-4 py-2 text-white placeholder-white/60 outline-none text-base"
                  placeholder={t('ui.launchpad.searchPlaceholder')}
                  value={searchText}
                  onChange={e => setSearchText(e.target.value)}
                />
              </div>
            </div>

            {/* Apps Grid */}
            <div className="max-w-3xl mx-auto px-6 pb-8">
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-x-6 gap-y-8">
                {search()
                  .filter(icon => icon.id !== 'launchpad')
                  .map((app, index) => (
                    <motion.div
                      key={`launchpad-${app.id}`}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05, ease: 'easeOut' }}
                      className="flex flex-col items-center group cursor-pointer"
                      onClick={e => {
                        e.stopPropagation();
                        // Every app click dismisses the launchpad — the branches
                        // below stop propagation, so the backdrop's close never runs.
                        toggleLaunchpad(false);
                        if (app.category === 'social' && app.link) {
                          window.open(app.link, '_blank');
                        } else if (app.id === 'computer') {
                          navigate(MACOS_ROUTES.ERROR);
                          setError(true);
                        } else {
                          handleAppClick(app.id);
                        }
                      }}
                    >
                      <div className="relative mb-2 transition-transform duration-200 group-hover:scale-110">
                        <div className="w-16 h-16">
                          <img src={app.img} alt={app.title} title={app.title} className="w-full h-full object-cover rounded-2xl" />
                        </div>
                      </div>
                      <span className="text-white text-sm font-medium text-center max-w-full truncate px-1">{app.title}</span>
                    </motion.div>
                  ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
