import { SeparatorIcon } from '@/assets/images';
import apps from '@/os/macos/data/apps';
import type { AppsData } from '@/os/macos/data/socials';
import { localizeApp } from '@/os/macos/i18n/localizeApps';
import { useWindows } from '@/os/macos/providers/WindowContext';
import { MACOS_ROUTES } from '@/os/macos/routes';
import { useDockStore } from '@/os/macos/stores/dock';
import useIsMobile from '@/shared/hooks/useIsMobile';
import { motion, MotionValue, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

interface DockProps {
  open?: (id: string) => void;
  showLaunchpad: boolean;
  toggleLaunchpad: (target: boolean) => void;
  hide: boolean;
  setError: (error: boolean) => void;
}

function useDockItemMotion(mouseX: MotionValue<number | null>, dockWidth: number, index: number, totalCount: number, isSeparator: boolean) {
  const rawScale = useTransform(mouseX, mx => {
    if (isSeparator) return 1;
    if (!dockWidth || mx === null) return 1;

    const iconWidth = dockWidth / totalCount;
    const iconCenterX = iconWidth * (index + 0.5);
    const distance = Math.abs(mx - iconCenterX);
    const influenceZone = iconWidth * 1.5;

    if (distance > influenceZone) return 1;
    const normalized = 1 - distance / influenceZone;
    return 1 + normalized * 0.4;
  });

  const scale = useSpring(rawScale, { stiffness: 1700, damping: 90 });

  const rawTranslateY = useTransform(scale, s => (isSeparator ? 0 : (1 - s) * 12));
  const translateY = useSpring(rawTranslateY, { stiffness: 1700, damping: 90 });

  return { scale, translateY };
}

function DockItem({
  icon,
  index,
  totalCount,
  mouseX,
  dockWidth,
  isOpen,
  isMinimised,
  isMobile,
  onClick,
}: {
  icon: AppsData;
  index: number;
  totalCount: number;
  mouseX: MotionValue<number | null>;
  dockWidth: number;
  isOpen: boolean;
  isMinimised: boolean;
  isMobile: boolean;
  onClick: () => void;
}) {
  const isSeparator = icon.category === 'separator';
  const { scale, translateY } = useDockItemMotion(mouseX, dockWidth, index, totalCount, isSeparator);

  return (
    <motion.div
      onClick={onClick}
      key={icon.id}
      id={'dock-' + icon.id}
      className="relative group flex flex-col items-center"
      style={{
        y: translateY,
        zIndex: scale.get() > 1.05 ? 50 : 10,
      }}
    >
      <motion.img
        onClick={() => {
          if (icon.category === 'social') {
            window.open(icon.link, '_blank');
          }
        }}
        src={icon.img}
        alt={isSeparator ? '' : icon.title}
        className={`h-9 sm:h-14 select-none drop-shadow-xl ${
          isSeparator ? 'w-[18px] md:w-[17px]' : 'w-9 sm:w-14'
        } ${isSeparator ? 'p-2' : 'p-1 md:p-2'} ${!isSeparator ? 'cursor-pointer' : 'cursor-default separator'}`}
        width={isSeparator ? 18 : 56}
        height={isSeparator ? 56 : 56}
        loading={index < 2 ? 'eager' : 'lazy'}
        fetchPriority={index === 0 ? 'high' : 'auto'}
        decoding="async"
        style={{
          originY: 1,
          scale,
          willChange: 'transform',
        }}
      />

      {/* Tooltip */}
      {!isMobile && icon.title && !isSeparator && (
        <div className="absolute top-[-45px] left-1/2 -translate-x-1/2 hidden group-hover:flex items-center">
          <div className="bg-white/90 backdrop-blur-2xl text-black/70 text-sm font-medium px-3 py-1 rounded-lg shadow-md bottom-triangle">
            {icon.title}
          </div>
        </div>
      )}

      {/* Running indicator dot */}
      {isOpen && (
        <span
          className={`absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${isMinimised ? 'bg-white/40' : 'bg-white'}`}
        />
      )}
    </motion.div>
  );
}

export default function Footer({ open, showLaunchpad, toggleLaunchpad, hide, setError }: DockProps) {
  const { t } = useTranslation('apps');
  const { openWindow, isWindowOpen, isWindowMin } = useWindows();
  const setDockSize = useDockStore(state => state.setDockSize);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue<number | null>(null);
  const isMobile = useIsMobile();
  const isBelowLg = useIsMobile(1024);
  const [dockRect, setDockRect] = useState({ left: 0, width: 0 });
  const navigate = useNavigate();
  const updateDockRect = useCallback(() => {
    if (!dockRef.current) return;
    const rect = dockRef.current.getBoundingClientRect();
    setDockRect({ left: rect.left, width: rect.width });
    setDockSize(rect.height);
  }, [setDockSize]);

  useEffect(() => {
    updateDockRect();
    const resizeObserver = new ResizeObserver(() => updateDockRect());
    if (dockRef.current) {
      resizeObserver.observe(dockRef.current);
    }
    window.addEventListener('resize', updateDockRect);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateDockRect);
    };
  }, [updateDockRect]);

  const handleAppClick = (appId: string) => {
    openWindow(appId);
    if (open) open(appId);
  };

  const displayApps = useMemo(() => {
    const result: AppsData[] = [];
    let lastCategory: string | null = null;

    let filtered = apps
      .filter(val => val?.category !== 'hidden_app')
      .filter(val => (isBelowLg ? val.category !== 'social' : true))
      .filter(val => (isMobile ? ['macos', 'portfolio'].indexOf(val.category) > -1 : true))
      .filter(val => (isMobile ? !['safari', 'vscode'].includes(val.id) : true))
      .filter(app => app.supported);

    if (isMobile) {
      filtered = filtered.slice(-5);
    }

    filtered.forEach((app, index) => {
      if (lastCategory && lastCategory !== app.category) {
        result.push({
          id: `separator-${index}`,
          title: t('ui.separator'),
          keywords: [],
          description: '',
          category: 'separator',
          supported: true,
          img: SeparatorIcon,
        });
      }
      result.push(localizeApp(app, t));
      lastCategory = app.category;
    });

    return result;
  }, [isMobile, isBelowLg, t]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(e.clientX - dockRect.left);
  };

  const handleMouseLeave = () => {
    mouseX.set(null);
  };

  return (
    <div className={`footer flex justify-center w-full fixed bottom-2 md:bottom-[15px] ${!hide ? 'z-50' : 'z-0'}`}>
      <div
        ref={dockRef}
        className="flex items-end px-4 py-2 w-fit m-auto bg-white/10 backdrop-blur-xl rounded-[20px] shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
        onMouseEnter={updateDockRect}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {displayApps.map((icon, displayIndex) => {
          const isOpen = icon.category !== 'separator' && isWindowOpen(icon.id);
          const isMinimised = icon.category !== 'separator' && isWindowMin(icon.id);

          const handleClick = () => {
            if (icon.category === 'separator' || icon.category === 'social') return;
            if (icon.id === 'launchpad') {
              toggleLaunchpad(!showLaunchpad);
              return;
            }
            if (icon.id === 'computer') {
              setError(true);
              navigate(MACOS_ROUTES.ERROR);
              return;
            }
            handleAppClick(icon.id);
          };

          return (
            <DockItem
              key={icon.id}
              icon={icon}
              index={displayIndex}
              totalCount={displayApps.length}
              mouseX={mouseX}
              dockWidth={dockRect.width}
              isOpen={isOpen}
              isMinimised={isMinimised}
              isMobile={isMobile}
              onClick={handleClick}
            />
          );
        })}
      </div>
    </div>
  );
}
