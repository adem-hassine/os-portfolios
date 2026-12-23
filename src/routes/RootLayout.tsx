import { CoreConfigContext, type Language } from '@/App';
import { appConfig as siteConfig } from '@/config/app';
import { appConfig } from '@/config/env';
import i18n, { LANGUAGE_STORAGE_KEY } from '@/i18n';
import { AudioProvider, ThemeProvider } from '@/providers';
import { osManifests, type OsSeo } from '@/router/os-registry';
import { ROUTES } from '@/routes';
import { generateStructuredData, setSEOMeta } from '@/shared/utils/seo-a11y';
import { useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

// Core screens plus every OS's own screens, keyed by exact pathname.
const PAGE_SEO: Record<string, OsSeo> = Object.assign(
  {
    [ROUTES.BIOS]: {
      title: `${siteConfig.siteName} | Boot Manager`,
      description: 'Choose which operating system to boot for the portfolio experience.',
      keywords: `portfolio boot manager, os selection, ${osManifests.map(os => os.id).join(', ')}`,
    },
    [ROUTES.OFFLINE]: {
      title: `${siteConfig.siteName} | Offline`,
      description: 'Offline fallback page for the portfolio application.',
    },
  },
  ...osManifests.map(os => os.seo ?? {}),
);

export function RootLayout() {
  const [lang, setLang] = useState<Language>((i18n.language === 'fr' ? 'fr' : 'en') as Language);
  const location = useLocation();

  const seoConfig = useMemo(() => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : siteConfig.siteUrl;
    const canonical = `${baseUrl}${location.pathname}`;
    const page = PAGE_SEO[location.pathname];

    if (page) {
      return {
        ...page,
        canonical,
        author: siteConfig.siteAuthor,
        ogSiteName: siteConfig.siteName,
        ogType: 'website' as const,
      };
    }

    return {
      title: siteConfig.siteTitle,
      description: siteConfig.siteDescription,
      keywords: siteConfig.siteKeywords,
      canonical,
      author: siteConfig.siteAuthor,
      ogTitle: siteConfig.ogTitle,
      ogDescription: siteConfig.ogDescription,
      ogImage: siteConfig.ogImage,
      ogType: siteConfig.ogType,
      ogSiteName: siteConfig.siteName,
      twitterTitle: siteConfig.twitterTitle,
      twitterDescription: siteConfig.twitterDescription,
      twitterImage: siteConfig.twitterImage,
      twitterCard: siteConfig.twitterCard,
    };
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = 'ltr';
  }, [lang]);

  // Keep this state in sync no matter where the language is changed from — the
  // macOS header uses `switchLanguage`, but the Ubuntu desktop changes i18n
  // directly, so listen for the underlying event to stay consistent across both.
  useEffect(() => {
    const handler = (next: string) => setLang(next.toLowerCase().startsWith('fr') ? 'fr' : 'en');
    i18n.on('languageChanged', handler);
    return () => {
      i18n.off('languageChanged', handler);
    };
  }, []);

  useEffect(() => {
    setSEOMeta(seoConfig);
  }, [seoConfig]);

  useEffect(() => {
    generateStructuredData('Organization', {
      name: siteConfig.siteName,
      url: typeof window !== 'undefined' ? window.location.origin : siteConfig.siteUrl,
      description: siteConfig.siteDescription,
    });
  }, []);

  const switchLanguage = (nextLang: Language) => {
    setLang(nextLang);
    void i18n.changeLanguage(nextLang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    document.documentElement.lang = nextLang;
    document.documentElement.dir = 'ltr';
  };

  return (
    <ThemeProvider>
      <AudioProvider>
        <CoreConfigContext.Provider
          value={{
            lang,
            theme: 'dark',
            switchLanguage,
            i18nEnabled: appConfig.enableI18n,
          }}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[9999] rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-lg"
          >
            Skip to main content
          </a>
          <main id="main-content" className="min-h-screen bg-white dark:bg-neutral-950 text-gray-900 dark:text-neutral-100">
            <Outlet />
          </main>
        </CoreConfigContext.Provider>
      </AudioProvider>
    </ThemeProvider>
  );
}
