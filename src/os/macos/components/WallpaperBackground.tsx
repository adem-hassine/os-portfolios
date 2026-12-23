import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

type ThemeWallpaper = {
  src: string;
  position: string;
  overlay: string;
  filter: string;
};

interface WallpaperBackgroundProps {
  wallpaper: ThemeWallpaper;
  themeKey: string;
  className?: string;
}

export function WallpaperBackground({ wallpaper, themeKey, className = '' }: WallpaperBackgroundProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="sync" initial={false}>
      <motion.div
        key={themeKey}
        className={`absolute inset-0 bg-cover bg-no-repeat ${className}`.trim()}
        style={{
          backgroundImage: `${wallpaper.overlay}, url(${wallpaper.src})`,
          backgroundPosition: wallpaper.position,
          filter: wallpaper.filter,
        }}
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.02, filter: `${wallpaper.filter} blur(8px)` }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, filter: `${wallpaper.filter} blur(0px)` }}
        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985, filter: `${wallpaper.filter} blur(10px)` }}
        transition={{
          duration: reduceMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
    </AnimatePresence>
  );
}
