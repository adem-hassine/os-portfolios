import { wallpapers, websites, type SiteData, type SiteSectionData } from '@/os/macos/config/safari';
import { useTheme } from '@/providers/ThemeProvider';
import { checkURL } from '@/utils/url';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface SafariState {
  goURL: string;
  currentURL: string;
}

interface SafariProps {
  width?: number;
}

interface NavProps {
  width: number;
  setGoURL: (url: string) => void;
}

interface NavSectionProps extends NavProps {
  section: SiteSectionData;
}

const NavSection = ({ width, section, setGoURL }: NavSectionProps) => {
  const compact = width < 640;
  const gridStyle: React.CSSProperties = {
    gridTemplateColumns: compact ? 'repeat(auto-fit, minmax(4.25rem, 1fr))' : 'repeat(auto-fit, minmax(5.5rem, 1fr))',
  };

  return (
    <div className="mx-auto w-full max-w-screen-md px-4 pt-8">
      <div className="ml-2 font-medium text-xl sm:text-2xl">{section.title}</div>
      <div className="mt-3 grid grid-flow-row gap-3" style={gridStyle}>
        {section.sites.map((site: SiteData) => (
          <div key={`safari-nav-${site.id}`} className="flex flex-col items-center gap-2">
            <div className="size-14 sm:size-16 mx-auto rounded-md overflow-hidden bg-white flex-center">
              {site.img ? (
                <img
                  src={site.img}
                  alt={site.title}
                  title={site.title}
                  className="size-full object-contain p-1.5 sm:p-2 cursor-pointer"
                  onClick={site.inner ? () => setGoURL(site.link) : () => window.open(site.link)}
                />
              ) : (
                <div
                  className="size-full flex-center cursor-default text-black"
                  onClick={site.inner ? () => setGoURL(site.link) : () => window.open(site.link)}
                >
                  <span text-lg>{site.title}</span>
                </div>
              )}
            </div>
            <span className="mt-2 mx-auto text-sm">{site.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const numTracker = Math.floor(Math.random() * 99 + 1);

const NavPage = ({ width, setGoURL, resolvedTheme }: NavProps & { resolvedTheme: 'light' | 'dark' }) => {
  const { t } = useTranslation('safari');
  const favoritesSection = { ...websites.favorites, title: t('favorites') };
  const frequentlyVisitedSection = { ...websites.freq, title: t('frequentlyVisited') };

  const compact = width < 640;
  const trackerGridStyle: React.CSSProperties = {
    gridTemplateColumns: compact ? '3rem minmax(0, 1fr)' : '4rem minmax(0, 1fr)',
  };

  return (
    <div
      className="w-full h-full min-h-0 safari-content overflow-y-auto bg-center bg-cover text-white"
      style={{
        backgroundImage: `url(${resolvedTheme === 'dark' ? wallpapers.dark.src : wallpapers.light.src})`,
        backgroundPosition: resolvedTheme === 'dark' ? wallpapers.dark.position : wallpapers.light.position,
      }}
    >
      <div className="w-full min-h-full pt-8">
        {/* Favorites */}
        <NavSection section={favoritesSection} setGoURL={setGoURL} width={width} />

        {/* Frequently Visited */}
        <NavSection section={frequentlyVisitedSection} setGoURL={setGoURL} width={width} />

        {/* Privacy Report */}
        <div className="mx-auto w-full max-w-screen-md pt-8 px-4 pb-16">
          <div className="font-medium text-xl text-white sm:text-2xl">{t('privacyReport')}</div>
          <div
            className="mt-4 grid min-h-16 w-full gap-3 rounded-xl bg-gray-50/70 p-4 text-sm text-black shadow-md dark:bg-gray-600/50 sm:h-16 sm:grid-cols-[4rem_minmax(0,1fr)] sm:items-center sm:p-0"
            style={trackerGridStyle}
          >
            <div className="flex-center space-x-2 sm:h-16">
              <span className="i-fa6-solid:shield-halved text-2xl" />
              <span className="text-xl">{numTracker}</span>
            </div>
            <div className="min-w-0 hstack px-0 sm:px-2">{t('privacyTrackers', { count: numTracker })}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const NoInternetPage = ({ resolvedTheme }: { resolvedTheme: 'light' | 'dark' }) => {
  const { t } = useTranslation('safari');

  return (
    <div
      className="w-full h-full min-h-0 safari-content overflow-y-auto bg-blue-50 bg-center bg-cover"
      style={{
        backgroundImage: `url(${resolvedTheme === 'dark' ? wallpapers.dark.src : wallpapers.light.src})`,
        backgroundPosition: resolvedTheme === 'dark' ? wallpapers.dark.position : wallpapers.light.position,
      }}
    >
      <div className="flex min-h-full w-full items-center justify-center px-6 py-10 text-white">
        <div className="max-w-md text-center">
          <div className="text-xl font-bold sm:text-2xl">{t('offlineTitle')}</div>
          <div className="pt-4 text-sm sm:text-base">{t('offlineDescription')}</div>
        </div>
      </div>
    </div>
  );
};

const Safari = ({ width }: SafariProps) => {
  const wifi = true;
  const { t } = useTranslation('safari');
  const { resolvedTheme } = useTheme();
  const [state, setState] = useState<SafariState>({
    goURL: '',
    currentURL: '',
  });

  const setGoURL = (url: string) => {
    const isValid = checkURL(url);

    if (isValid) {
      if (url.substring(0, 7) !== 'http://' && url.substring(0, 8) !== 'https://') url = `https://${url}`;
    } else if (url !== '') {
      url = `https://www.bing.com/search?q=${url}`;
    }

    setState({
      goURL: url,
      currentURL: url,
    });
  };

  const pressURL = (e: React.KeyboardEvent) => {
    const keyCode = e.key;
    if (keyCode === 'Enter') setGoURL((e.target as HTMLInputElement).value);
  };

  const buttonColor = state.goURL === '' ? 'text-c-400' : 'text-c-700';
  const grid = (width as number) < 640 ? 'grid-cols-2' : 'grid-cols-3';
  const hideLast = (width as number) < 640 ? 'hidden' : 'flex';

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
      <div className={`grid ${grid} items-center gap-2 bg-c-white px-2 py-2 sm:h-10 sm:gap-0 sm:py-0`}>
        <div className="flex items-center justify-between sm:justify-start">
          <button className={`safari-btn w-7 ${buttonColor}`} onClick={() => setGoURL('')}>
            <span className="i-jam:chevron-left text-xl" />
          </button>
          <button className="safari-btn w-7 text-c-400">
            <span className="i-jam:chevron-right text-xl" />
          </button>
          <button className="safari-btn w-9 ml-3 text-c-700">
            <span className="i-bi:layout-sidebar text-sm" />
          </button>
        </div>
        <div className="hstack min-w-0 space-x-2 px-0 sm:px-2">
          <button className="safari-btn w-9 -ml-0 sm:-ml-10 text-c-400" aria-label="Safari Search">
            <span className="i-ion:search-outline text-sm opacity-75" />
          </button>
          <input
            type="text"
            value={state.currentURL}
            onChange={e => setState({ ...state, currentURL: e.target.value })}
            onKeyPress={pressURL}
            className="h-7 w-full min-w-0 rounded border-2 border-transparent bg-c-200 p-2 text-center text-sm font-normal text-c-500 no-outline focus:border-blue-400 dark:focus:border-blue-500 sm:h-6"
            placeholder={t('searchPlaceholder')}
          />
        </div>
        <div className={`${hideLast} justify-end space-x-2 px-0 sm:px-2`}>
          <button className={`safari-btn w-9 ${buttonColor}`}>
            <span className="i-ion:share-outline" />
          </button>
          <button className="safari-btn w-9 ml-3 text-c-700">
            <span className="i-ion:copy-outline" />
          </button>
        </div>
      </div>

      {wifi ? (
        state.goURL === '' ? (
          <NavPage setGoURL={setGoURL} width={width as number} resolvedTheme={resolvedTheme} />
        ) : (
          <iframe title={'Safari clone browser'} src={state.goURL} className="safari-content h-full w-full flex-1 bg-white" />
        )
      ) : (
        <NoInternetPage resolvedTheme={resolvedTheme} />
      )}
    </div>
  );
};

export default Safari;
