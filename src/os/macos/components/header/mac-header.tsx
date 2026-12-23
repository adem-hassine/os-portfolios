import { CoreConfigContext, type Language } from '@/App';
import { appConfig } from '@/config/env';
import apps from '@/os/macos/data/apps';
import type { AppsData } from '@/os/macos/data/socials';
import { localizeApp, localizeApps } from '@/os/macos/i18n/localizeApps';
import type { MacActions } from '@/os/macos/interfaces/MacOSStyles';
import { useWindows } from '@/os/macos/providers/WindowContext';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import useIsMobile from '@/shared/hooks/useIsMobile';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { CalendarPopover } from './CalendarPopover.tsx';
import { ControlCenter } from './ControlCenter.tsx';

const languages: Array<{ code: Language; label: string; flag: string }> = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
];

export const useBattery = () => {
  const [battery, setBattery] = useState<{
    level: number;
    charging: boolean;
    chargingTime: number;
    dischargingTime: number;
  } | null>(null);

  useEffect(() => {
    const getBattery = async () => {
      try {
        // @ts-ignore - Battery API is experimental
        if ('getBattery' in navigator) {
          // @ts-ignore
          const batteryManager = await navigator.getBattery();
          setBattery({
            level: batteryManager.level,
            charging: batteryManager.charging,
            chargingTime: batteryManager.chargingTime,
            dischargingTime: batteryManager.dischargingTime,
          });

          const updateBattery = () => {
            setBattery({
              level: batteryManager.level,
              charging: batteryManager.charging,
              chargingTime: batteryManager.chargingTime,
              dischargingTime: batteryManager.dischargingTime,
            });
          };

          batteryManager.addEventListener('chargingchange', updateBattery);
          batteryManager.addEventListener('levelchange', updateBattery);

          return () => {
            batteryManager.removeEventListener('chargingchange', updateBattery);
            batteryManager.removeEventListener('levelchange', updateBattery);
          };
        }
      } catch (error) {
        console.log('Battery API not supported');
      }
    };

    getBattery();
  }, []);

  return battery;
};

// Apple Menu Component
const AppleMenu = ({
  isOpen,
  onClose,
  logout,
  shut,
  restart,
  sleep,
}: {
  isOpen: boolean;
  onClose: () => void;
  logout: () => void;
  shut: (e: any) => void;
  restart: (e: any) => void;
  sleep: (e: any) => void;
}) => {
  const { t } = useTranslation(['apps', 'pages']);
  const menuRef = useRef<HTMLDivElement>(null);
  const name = t('hero.name', { ns: 'pages' });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className="absolute top-10 left-0 w-64 bg-white dark:bg-neutral-900 backdrop-blur-md rounded-lg shadow-lg border border-gray-200/50 dark:border-white/10 py-2 z-50"
    >
      <div className="px-4 py-2 border-b border-gray-200/50 dark:border-white/10">
        <p className="text-sm font-medium text-gray-800 dark:text-neutral-100">{t('ui.apple.about')}</p>
      </div>
      <div className="py-1">
        <div
          className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-800 cursor-pointer text-sm text-gray-700 dark:text-neutral-200"
          onClick={sleep}
        >
          {t('ui.apple.sleep')}
        </div>
        <div
          className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-800 cursor-pointer text-sm text-gray-700 dark:text-neutral-200"
          onClick={restart}
        >
          {t('ui.apple.restart')}
        </div>
        <div
          className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-800 cursor-pointer text-sm text-gray-700 dark:text-neutral-200"
          onClick={shut}
        >
          {t('ui.apple.shutdown')}
        </div>
        <div className="border-t border-gray-200/50 dark:border-white/10 my-1"></div>
        <div
          className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-800 cursor-pointer text-sm text-gray-700 dark:text-neutral-200"
          onClick={logout}
        >
          {t('ui.apple.logout', { name })}
        </div>
      </div>
    </div>
  );
};

const SpotlightSearch = ({
  isOpen,
  onClose,
  toggleLaunchpad,
  showLaunchpad,
  setError,
  openApp,
}: {
  isOpen: boolean;
  onClose: () => void;
  openApp: (id: string) => void;
  showLaunchpad: boolean;
  toggleLaunchpad: (target: boolean) => void;
  setError: (error: boolean) => void;
}) => {
  const { t } = useTranslation('apps');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const localizedApps = useMemo(() => localizeApps(apps, t), [t]);

  const getSearchResults = () => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();

    return localizedApps
      .filter(app => app.supported)
      .filter(app => app.category != 'hidden_app')
      .filter(
        app =>
          app.title.toLowerCase().includes(query) || app.category.toLowerCase().includes(query) || app.id.toLowerCase().includes(query),
      )
      .map(app => ({
        ...app,
        type: getAppTypeLabel(app.category),
      }))
      .slice(0, 8);
  };

  const getAppTypeLabel = (category: string) => {
    switch (category) {
      case 'portfolio':
        return t('ui.category.portfolio');
      case 'social':
        return t('ui.category.social');
      case 'macos':
        return t('ui.category.macos');
      default:
        return t('ui.category.default');
    }
  };

  const searchResults = getSearchResults();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      setSearchQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => Math.min(prev + 1, searchResults.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (searchResults[selectedIndex]) {
            handleAppSelect(searchResults[selectedIndex]);
          }
          break;
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, searchResults, selectedIndex, onClose]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  const handleAppSelect = (app: AppsData) => {
    onClose();

    if (app.category === 'social') {
      window.open(app.link, '_blank');
      return;
    } else if (app.id === 'launchpad') {
      toggleLaunchpad(!showLaunchpad);
      return;
    } else if (app.id === 'computer') {
      setError(true);
      return;
    }
    openApp(app.id);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 w-full h-full flex items-start justify-center pt-20">
      <div ref={searchContainerRef} className="w-full max-w-2xl mx-4">
        <div className="bg-white dark:bg-neutral-900 backdrop-blur-md rounded-xl shadow-2xl border border-gray-200/50 dark:border-white/10 overflow-hidden">
          {/* Search Input */}
          <div className="p-4 border-b border-gray-200/50 dark:border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-xl">🔍</span>
              <input
                ref={inputRef}
                type="text"
                placeholder={t('ui.spotlight.placeholder')}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 text-black dark:text-neutral-100 bg-transparent outline-none text-lg placeholder-gray-500 dark:placeholder-neutral-400"
              />
              <span className="text-xs text-gray-400 bg-gray-100 dark:bg-neutral-800 dark:text-neutral-300 px-2 py-1 rounded">ESC</span>
            </div>
          </div>

          {/* Search Results */}
          {searchQuery ? (
            <div className="max-h-96 overflow-y-auto">
              {searchResults.length > 0 ? (
                searchResults.map((result, index) => (
                  <div
                    key={result.id}
                    onClick={() => handleAppSelect(result)}
                    className={`flex items-center gap-4 p-4 cursor-pointer transition-colors ${
                      index === selectedIndex
                        ? 'bg-blue-50 dark:bg-blue-500/15 border-l-4 border-blue-500'
                        : 'hover:bg-gray-50 dark:hover:bg-neutral-800'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-neutral-800 flex items-center justify-center">
                      <img src={result.img} alt={result.title} className="w-10 h-10 object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="font-semibold text-gray-900 dark:text-neutral-100 truncate">{result.title}</div>
                        <span className="text-xs bg-gray-200 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 px-2 py-0.5 rounded-full flex-shrink-0">
                          {result.type}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-neutral-300 truncate">{result.description}</div>
                      {result.keywords.length > 0 && (
                        <div className="flex gap-1 mt-1 flex-wrap">
                          {result.keywords.slice(0, 3).map((keyword, i) => (
                            <span key={i} className="text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                              {keyword}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    {result.link && (
                      <div className="text-xs text-gray-400 dark:text-neutral-400 flex-shrink-0">
                        <span className="bg-gray-100 dark:bg-neutral-800 px-2 py-1 rounded">{t('ui.spotlight.external')}</span>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-gray-500 dark:text-neutral-300">
                  <div className="text-4xl mb-2">🔍</div>
                  <div className="font-medium mb-1">{t('ui.spotlight.noResultsTitle')}</div>
                  <div className="text-sm">{t('ui.spotlight.noResultsHint')}</div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500 dark:text-neutral-300">
              <div className="text-4xl mb-2">✨</div>
              <div className="font-medium mb-1">{t('ui.spotlight.title')}</div>
              <div className="text-sm">{t('ui.spotlight.subtitle')}</div>
              <div className="text-xs mt-3 text-gray-400 dark:text-neutral-400">{t('ui.spotlight.hint')}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export interface TopBarState {
  date?: Date;
  showControlCenter?: boolean;
  showWifiMenu?: boolean;
  showAppleMenu?: boolean;
}

interface TopBarProps extends MacActions {
  title?: string;
  setSpotlightBtnRef?: (value: React.RefObject<HTMLDivElement>) => void;
  hide: boolean;
  toggleSpotlight?: () => void;
  showLaunchpad: boolean;
  toggleLaunchpad: (target: boolean) => void;
  openApp: (id: string) => void;
}

export function Header(props: TopBarProps) {
  const [dateTime, setDateTime] = useState('');
  const isMobile = useIsMobile();
  const { t } = useTranslation(['common', 'pages']);
  const name = t('hero.name', { ns: 'pages' });
  const { lang, switchLanguage } = useContext(CoreConfigContext);
  const { focusedWindow } = useWindows();
  const localizedFocusedWindow = useMemo(() => (focusedWindow ? localizeApp(focusedWindow, t) : undefined), [focusedWindow, t]);
  const [selectedLanguage, setSelectedLanguage] = useState(languages.find(l => l.code === lang) || languages[0]);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLanguageChange = (language: (typeof languages)[0]) => {
    setSelectedLanguage(language);
    switchLanguage(language.code);
    setLanguageMenuOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLanguageMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  useEffect(() => {
    const currentLang = languages.find(l => l.code === lang);
    if (currentLang) {
      setSelectedLanguage(currentLang);
    }
  }, [lang]);

  const getBatteryMessage = () => {
    return t('batteryMessage');
  };
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
      const formattedDateTime = isMobile
        ? now.toLocaleString(locale, {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })
        : now.toLocaleString(locale, {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          });
      setDateTime(formattedDateTime);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000 * 60);
    return () => clearInterval(interval);
  }, [isMobile, lang]);

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full h-[23px] md:h-[35px] bg-gray dark:bg-neutral-900/80 backdrop-blur-md flex justify-between items-center px-2 md:px-4 text-white text-xs ${
          !props.hide ? 'z-99' : 'z-0'
        }`}
      >
        {/* Left side */}
        <div className="flex items-center gap-1 md:gap-2 text-black dark:text-white h-full relative">
          <button
            className="flex items-center justify-center w-6 h-6 md:w-8 md:h-8 hover:bg-gray-200/30 rounded-md transition-all duration-200 hover:scale-105"
            onClick={() => setAppleMenuOpen(!appleMenuOpen)}
          >
            <IcoMoonIcon name="apple" className="text-[12px] md:text-[16px] flex items-center justify-center" />
          </button>
          <p className="font-medium text-[10px] md:text-[14px] pt-[2px] m-0 md:pt-[5px] capitalize select-none">
            {localizedFocusedWindow?.title ?? t('desktop')}
          </p>

          {/* Apple Menu — stays inside relative parent, it's a dropdown not a panel */}
          <AppleMenu
            isOpen={appleMenuOpen}
            onClose={() => setAppleMenuOpen(false)}
            logout={() => props.setLogin!(false)}
            shut={props.shutMac}
            restart={props.restartMac}
            sleep={props.sleepMac}
          />
        </div>

        {/* Right side */}
        <div className="flex items-center gap-1 md:gap-2 text-black dark:text-white h-full relative">
          <div className="flex gap-1 md:gap-2 items-center border-e-2 pe-2 md:pe-3 h-[17px] md:h-[25px]">
            <div className="flex items-center justify-center w-5 h-5 md:w-6 md:h-6">
              <IcoMoonIcon name="user" className="text-[12px] md:text-[16px]" />
            </div>
            <p className="font-medium text-[10px] md:text-[13px] pt-[6px] capitalize pb-1 select-none">{name}</p>
          </div>

          <div className="flex gap-1 md:gap-2 items-center h-full relative">
            {/* Language Selector */}
            {appConfig.enableI18n && (
              <div ref={dropdownRef} className="relative flex items-center">
                <button
                  onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                  className="flex justify-center items-center rounded-[4px] md:rounded-md bg-black text-white w-[20px] h-[18px] md:w-[28px] md:h-[24px] cursor-pointer hover:bg-gray-800 hover:scale-105 transition-all duration-200"
                  title={t('language.current', { label: selectedLanguage.label })}
                >
                  <span className="text-[8px] md:text-[11px] font-medium">{selectedLanguage.code.toUpperCase()}</span>
                </button>

                {languageMenuOpen && (
                  <div className="absolute top-10 right-[-35px]  z-50">
                    <div className="bg-white dark:bg-neutral-900 backdrop-blur-2xl text-black dark:text-neutral-100 text-xs font-medium rounded-xl p-2 relative shadow-lg border border-gray-200/50 dark:border-white/10">
                      {languages.map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => handleLanguageChange(lang)}
                          className="flex items-center gap-2 w-full rounded-lg px-2 py-2 text-[15px] hover:bg-gray-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors"
                        >
                          <div className="w-[20px]">{selectedLanguage.code === lang.code && <span>✔</span>}</div>
                          <span className="font-mono rounded-md bg-black text-white px-2 py-1 text-xs">{lang.code.toUpperCase()}</span>
                          <span>{lang.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Battery Icon */}
            <div className="relative group flex items-center">
              <button className="flex items-center justify-center w-6 h-6 md:w-8 md:h-8 hover:bg-gray-200/30 rounded-md transition-all duration-200 hover:scale-105">
                <IcoMoonIcon name="batterie" className="text-[14px] md:text-[18px] cursor-pointer" />
              </button>
              <div className="absolute top-10 right-[-50px] mb-2 hidden group-hover:flex items-center z-50">
                <div className="bg-white dark:bg-neutral-900 backdrop-blur-2xl text-black dark:text-neutral-100 text-xs font-medium px-3 py-1 rounded-lg relative shadow-lg border border-gray-200/50 dark:border-white/10">
                  <p className="text-[13px] py-1 px-2 whitespace-nowrap">{getBatteryMessage()}</p>
                </div>
              </div>
            </div>

            {/* WiFi */}
            <button className="flex items-center justify-center w-5 h-5 md:w-8 md:h-8 hover:bg-gray-200/30 rounded-md transition-all duration-200 hover:scale-105">
              <IcoMoonIcon name="wifi" className="text-[12px] md:text-[14px]" />
            </button>

            {/* Spotlight */}
            <button
              className="flex items-center justify-center w-6 h-6 md:w-8 md:h-8 hover:bg-gray-200/30 rounded-md transition-all duration-200 hover:scale-105"
              onClick={() => setSpotlightOpen(!spotlightOpen)}
            >
              <IcoMoonIcon name="loopp" className="text-[14px] md:text-[16px]" />
            </button>

            {/* Control Center trigger */}
            <button
              className="flex items-center justify-center w-6 h-6 md:w-8 md:h-8 hover:bg-gray-200/30 rounded-md transition-all duration-200 hover:scale-105"
              onClick={() => {
                setCalendarOpen(false);
                setControlCenterOpen(!controlCenterOpen);
              }}
            >
              <IcoMoonIcon name="menubar" className="text-[14px] md:text-[18px]" />
            </button>

            <button
              type="button"
              className="rounded-md px-1.5 py-1 font-medium text-[10px] md:text-[13px] capitalize select-none hover:bg-gray-200/30 transition-colors"
              onClick={() => {
                setControlCenterOpen(false);
                setCalendarOpen(!calendarOpen);
              }}
              aria-expanded={calendarOpen}
              aria-label={t('calendar.open', { ns: 'common', defaultValue: 'Open calendar' })}
            >
              {dateTime}
            </button>
          </div>
        </div>
      </div>

      {/*
        ControlCenter and SpotlightSearch are portaled to document.body so they
        are never clipped or offset by any ancestor's `relative`, `overflow`,
        or `z-index` stacking context. They use `fixed` positioning internally
        and now correctly anchor to the viewport, not the header.
      */}
      {createPortal(<ControlCenter isOpen={controlCenterOpen} onClose={() => setControlCenterOpen(false)} />, document.body)}
      {createPortal(<CalendarPopover isOpen={calendarOpen} onClose={() => setCalendarOpen(false)} />, document.body)}

      {createPortal(
        <SpotlightSearch
          toggleLaunchpad={props.toggleLaunchpad}
          showLaunchpad={props.showLaunchpad}
          setError={props.setError}
          isOpen={spotlightOpen}
          onClose={() => setSpotlightOpen(false)}
          openApp={props.openApp}
        />,
        document.body,
      )}
    </>
  );
}
