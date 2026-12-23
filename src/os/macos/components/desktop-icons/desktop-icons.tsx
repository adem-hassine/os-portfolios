import apps from '@/os/macos/data/apps';
import { localizeApps } from '@/os/macos/i18n/localizeApps';
import { useWindows } from '@/os/macos/providers/WindowContext';
import { MACOS_ROUTES } from '@/os/macos/routes';
import { useDockStore } from '@/os/macos/stores/dock';
import { useWindowSize } from '@/shared/hooks';
import useIsMobile from '@/shared/hooks/useIsMobile';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface DesktopIconsProps {
  open?: (id: string) => void;
  showLaunchpad: boolean;
  toggleLaunchpad: (target: boolean) => void;
  setError?: (error: boolean) => void;
}

export function DesktopIcons({ open, showLaunchpad, toggleLaunchpad, setError }: DesktopIconsProps) {
  const { t } = useTranslation('apps');
  const isMobile = useIsMobile();
  const { winHeight } = useWindowSize();
  const { openWindow, isWindowOpen } = useWindows();
  const dockSize = useDockStore(state => state.dockSize);
  const navigate = useNavigate();
  const desktopRows = !isMobile ? Math.min(6, Math.max(3, Math.floor((winHeight - dockSize - 100) / 92))) : undefined;
  const localizedApps = useMemo(() => localizeApps(apps, t), [t]);
  const handleAppClick = (appId: string) => {
    openWindow(appId);
    if (open) open(appId);
  };
  const gridClasses = [
    'absolute left-2 grid grid-cols-4 md:grid-cols-6 gap-x-1 gap-y-1 md:gap-x-2 md:gap-y-1',
    'lg:left-3 lg:top-16 lg:grid-flow-col lg:auto-cols-[78px] lg:gap-x-1 lg:gap-y-0',
    isMobile ? 'top-15' : 'top-20',
  ].join(' ');

  const iconCellClasses = [
    'flex h-[72px] sm:h-[74px] md:h-[78px] lg:h-[80px] w-full max-w-[78px]',
    'flex-col items-center justify-start gap-1 overflow-hidden cursor-pointer group',
    'rounded-md bg-transparent px-1 py-1',
  ].join(' ');

  const handleIconClick = (iconId: string) => {
    if (iconId === 'launchpad') {
      toggleLaunchpad(!showLaunchpad);
      return;
    }
    if (iconId === 'computer') {
      if (setError) {
        setError(true);
        navigate(MACOS_ROUTES.ERROR);
      }
      return;
    }
    handleAppClick(iconId);
  };

  return (
    <div
      className={gridClasses}
      style={!isMobile ? { bottom: `${dockSize + 12}px`, gridTemplateRows: `repeat(${desktopRows}, minmax(0, 1fr))` } : undefined}
    >
      {localizedApps
        .filter(app => app.supported)
        .filter(icon => icon.category === 'macos' || icon.category === 'portfolio')
        .map((icon, i) => {
          const isOpen = isWindowOpen(icon.id);

          return (
            <div key={i} className={iconCellClasses} onClick={() => handleIconClick(icon.id)}>
              <div className="relative">
                <img
                  src={icon.img}
                  alt={icon.title}
                  className="h-11 w-11 object-contain transition-transform duration-200 group-hover:scale-110"
                />
                {isOpen && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white" />}
              </div>
              <p className="text-center text-[11px] font-medium leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] line-clamp-2 px-0.5">
                {icon.title}
              </p>
            </div>
          );
        })}
    </div>
  );
}
