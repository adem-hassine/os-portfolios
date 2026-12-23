import { AppWindow, DesktopIcons, Footer, Header, WallpaperBackground } from '@/os/macos/components';
import type { MacActions } from '@/os/macos/interfaces/MacOSStyles';
import { useWindows } from '@/os/macos/providers/WindowContext';
import { useTheme } from '@/providers/ThemeProvider';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useOutletContext, useParams } from 'react-router-dom';

import { appImages } from '@/os/macos/constants/appImages.ts';
import apps from '@/os/macos/data/apps';
import { localizeApp } from '@/os/macos/i18n/localizeApps';
import { MACOS_ROUTES } from '@/os/macos/routes';
import { Game2048 } from '@/shared/apps/game2048';
import { Music } from '@/shared/apps/music-player';
import { minMarginY } from '@/utils';
import { Bin } from './bin';
import { FaceTime } from './facetime';
import { Home } from './home';
import { WindowProjects } from './home/components/projects';
import { Launchpad } from './launchpad';
import { ProjectDetails } from './projects-details';
import { Safari } from './safari';
import { SimpleContact } from './simple-contact';
import { Terminal } from './terminal';
import { VSCode } from './vscode';

const APP_COMPONENTS: Record<string, React.ComponentType> = {
  home: Home,
  projects: WindowProjects,
  contact: SimpleContact,
  terminal: Terminal,
  music: Music,
  bin: Bin,
  project_details: ProjectDetails,
  safari: Safari,
  facetime: FaceTime,
  vscode: VSCode,
  game2048: Game2048,
};
const VALID_APP_IDS = Object.keys(APP_COMPONENTS);

interface DesktopContextType extends Partial<MacActions> {
  setLogin?: (value: boolean | ((prevVar: boolean) => boolean)) => void;
}

export default function DesktopLayout() {
  const { t } = useTranslation(['apps', 'pages']);
  const { resolvedTheme } = useTheme();
  const wallpaper = appImages.wallpapers[resolvedTheme];
  const context = useOutletContext<DesktopContextType>();
  const navigate = useNavigate();
  const { appId, projectId } = useParams();

  const {
    openWindow,
    closeWindow,
    focusWindow,
    maximizeWindow,
    minimizeWindow,
    isWindowOpen,
    isWindowMin,
    isWindowMax,
    getWindowZ,
    activeWindows,
  } = useWindows();

  const [showLaunchpad, setShowLaunchpad] = useState(false);
  const [currentTitle, setCurrentTitle] = useState(t('ui.finder'));

  const openApp = (id: string): void => {
    const app = apps.find(a => a.id === id);

    openWindow(id);
    setShowLaunchpad(false);

    if (app) setCurrentTitle(localizeApp(app, t).title);
  };

  const closeApp = (id: string): void => {
    closeWindow(id);
    // If the URL points at the window we just closed, drop back to the bare desktop.
    // Other windows stay open (their state lives in WindowContext, not the URL).
    if ((projectId && id === 'project_details') || (appId && id === appId)) {
      navigate(MACOS_ROUTES.DESKTOP, { replace: true });
    }
  };

  // Open the window the URL points at, on load and whenever the deep link changes.
  // openWindow is idempotent, so re-running on navigation is safe.
  useEffect(() => {
    if (projectId) {
      openWindow('project_details');
      const app = apps.find(a => a.id === 'project_details');
      if (app) setCurrentTitle(localizeApp(app, t).title);
      return;
    }
    if (appId && VALID_APP_IDS.includes(appId)) {
      openWindow(appId);
      const app = apps.find(a => a.id === appId);
      if (app) setCurrentTitle(localizeApp(app, t).title);
    } else if (appId) {
      navigate(MACOS_ROUTES.ERROR, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appId, projectId]);
  const setAppMax = (id: string, target?: boolean): void => {
    const newMax = target !== undefined ? target : !isWindowMax(id);
    maximizeWindow(id, newMax);
  };

  const minimizeApp = (id: string): void => {
    minimizeWindow(id);
  };

  const focusApp = (id: string): void => {
    focusWindow(id);
    const app = apps.find(a => a.id === id);
    if (app) setCurrentTitle(localizeApp(app, t).title);
  };

  const toggleLaunchpad = (target: boolean) => setShowLaunchpad(target);

  const anyMaximised = activeWindows.some(w => w.isMax);

  const renderAppWindows = () => {
    return apps
      .filter(app => app.supported && isWindowOpen(app.id))
      .map(app => {
        const AppComponent = APP_COMPONENTS[app.id];
        if (!AppComponent) return null;

        const isMin = isWindowMin(app.id);
        const isMax = isWindowMax(app.id);
        const z = getWindowZ(app.id);
        return (
          <AppWindow
            key={`window-${app.id}`}
            id={app.id}
            title={localizeApp(app, t).title}
            width={app.width}
            height={app.height}
            minWidth={app.minWidth}
            minHeight={app.minHeight}
            aspectRatio={app.aspectRatio}
            x={app.x}
            y={app.y}
            z={z}
            max={isMax}
            min={isMin}
            withSidebar={app.withSidebar}
            close={closeApp}
            setMax={setAppMax}
            setMin={minimizeApp}
            focus={focusApp}
            openApp={openApp}
          >
            <AppComponent />
          </AppWindow>
        );
      });
  };

  return (
    <div className="h-screen w-screen relative font-clash" id={'desktop-screen'}>
      <h1 className="sr-only">{`${t('hero.name', { ns: 'pages' })} - ${t('hero.title', { ns: 'pages' })}`}</h1>
      <WallpaperBackground wallpaper={wallpaper} themeKey={resolvedTheme} />

      <Header
        toggleLaunchpad={toggleLaunchpad}
        showLaunchpad={showLaunchpad}
        openApp={openApp}
        hide={anyMaximised}
        setLogin={context?.setLogin || (() => {})}
        setError={context?.setError || (() => {})}
        shutMac={context?.shutMac || (() => {})}
        restartMac={context?.restartMac || (() => {})}
        sleepMac={context?.sleepMac || (() => {})}
        title={currentTitle}
      />

      <DesktopIcons
        showLaunchpad={showLaunchpad}
        toggleLaunchpad={toggleLaunchpad}
        open={openApp}
        setError={context?.setError || (() => {})}
      />

      {showLaunchpad && (
        <Launchpad setError={context?.setError || (() => {})} open={openApp} show={showLaunchpad} toggleLaunchpad={toggleLaunchpad} />
      )}

      <div
        className="window-bound absolute inset-0 z-10"
        style={{
          top: anyMaximised ? 0 : minMarginY,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      >
        {renderAppWindows()}
      </div>

      <Footer
        showLaunchpad={showLaunchpad}
        toggleLaunchpad={toggleLaunchpad}
        open={openApp}
        hide={anyMaximised}
        setError={context?.setError || (() => {})}
      />
    </div>
  );
}
