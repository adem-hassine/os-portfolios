import i18n from '@/i18n';
import profile from '@shared-config/profile.json';
import commonEn from './common/en.json';
import commonFr from './common/fr.json';
import pagesEn from './pages/en.json';
import pagesFr from './pages/fr.json';
import safariEn from './safari/en.json';
import safariFr from './safari/fr.json';

// Identity is a single source of truth in `shared-config/profile.json`. Bridge
// it into the macOS `pages.hero` block so every consumer (Hero, projects,
// terminal, contact) keeps reading it from i18n.
const heroIdentity = {
  name: profile.name,
  email: profile.email,
  location: profile.location,
  title: profile.title,
  tagline: profile.role,
};

const bundles = {
  en: { common: commonEn, safari: safariEn, pages: { ...pagesEn, hero: { ...pagesEn.hero, ...heroIdentity } } },
  fr: { common: commonFr, safari: safariFr, pages: { ...pagesFr, hero: { ...pagesFr.hero, ...heroIdentity } } },
};

for (const [lng, namespaces] of Object.entries(bundles)) {
  for (const [ns, resources] of Object.entries(namespaces)) {
    i18n.addResourceBundle(lng, ns, resources, true, true);
  }
}
