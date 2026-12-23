import { createContext } from 'react';
import './App.css';

import { appConfig } from '@/config/env.ts';

export type Language = 'en' | 'fr';
export type Theme = 'light' | 'dark' | 'system';

export interface CoreConfig {
  lang: Language;
  theme: Theme;
  switchLanguage: (lang: Language) => void;
  i18nEnabled: boolean;
}

export const CoreConfigContext = createContext<CoreConfig>({
  lang: 'en',
  theme: 'dark',
  switchLanguage: _ => {},
  i18nEnabled: appConfig.enableI18n,
});
