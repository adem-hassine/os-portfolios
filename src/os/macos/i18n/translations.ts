import { InternalFatalErrorDictionary } from '@/os/macos/layouts/internal-fatal-error/internalFatalError-i18n';

function flattenTranslations(dictionary: any): any {
  let flattened: any = { en: {}, fr: {}, ar: {} };

  for (const namespace in dictionary) {
    for (const key in dictionary[namespace]) {
      if (typeof dictionary[namespace][key] === 'object') {
        for (const lang in dictionary[namespace][key]) {
          flattened[lang][`${namespace}.${key}`] = dictionary[namespace][key][lang];
        }
      }
    }
  }

  for (const lang in flattened) {
    flattened[lang] = { translation: flattened[lang] };
  }

  return flattened;
}

export const translations = [InternalFatalErrorDictionary]
  .map(val => flattenTranslations(val))
  .reduce((acc, current) => {
    Object.keys(current).forEach(lang => {
      if (!acc[lang]) {
        acc[lang] = {};
      }
      // Merge translations for each language
      acc[lang].translation = {
        ...acc[lang].translation,
        ...current[lang].translation,
      };
    });
    return acc;
  }, {} as any);
