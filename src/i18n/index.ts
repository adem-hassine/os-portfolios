import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import appsEn from './apps/en.json';
import appsFr from './apps/fr.json';

const LANGUAGE_STORAGE_KEY = 'portfolio-language';

const getInitialLanguage = (): 'en' | 'fr' => {
  const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (saved === 'fr' || saved === 'en') return saved;

  const browserLanguage = navigator.language.toLowerCase();
  return browserLanguage.startsWith('fr') ? 'fr' : 'en';
};

// Only the namespace shared by every OS lives here. Each OS registers its own
// namespaces (see `src/os/macos/i18n/register.ts`).
const resources = {
  en: { apps: appsEn },
  fr: { apps: appsFr },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  ns: ['apps'],
  defaultNS: 'apps',
  interpolation: {
    escapeValue: false,
  },
});

export { LANGUAGE_STORAGE_KEY };
export default i18n;
