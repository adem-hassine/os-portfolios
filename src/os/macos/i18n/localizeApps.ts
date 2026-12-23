import i18n from '@/i18n';
import type { AppsData } from '@/os/macos/data/socials';
import type { TFunction } from 'i18next';

const KEYWORD_SEPARATOR = '|||';

const translateWithFallback = (t: TFunction | undefined, key: string, fallback: string): string => {
  const translator = t ?? i18n.t.bind(i18n);
  return translator(key, { ns: 'apps', defaultValue: fallback }) as string;
};

export const localizeApp = (app: AppsData, t?: TFunction): AppsData => {
  const title = translateWithFallback(t, `catalog.${app.id}.title`, app.title);
  const description = translateWithFallback(t, `catalog.${app.id}.description`, app.description);
  const keywordString = translateWithFallback(t, `catalog.${app.id}.keywords`, app.keywords.join(KEYWORD_SEPARATOR));
  const keywords = keywordString
    .split(KEYWORD_SEPARATOR)
    .map(value => value.trim())
    .filter(Boolean);

  return {
    ...app,
    title,
    description,
    keywords,
  };
};

export const localizeApps = (items: AppsData[], t?: TFunction): AppsData[] => items.map(app => localizeApp(app, t));
