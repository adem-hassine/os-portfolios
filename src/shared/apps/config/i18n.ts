import { getLang, makeTranslator, onLanguageChanged, pick, setLang, toggleLang, type Bilingual } from '@/shared/i18n/lang';

// The language plumbing is shell-agnostic and shared; re-exported here so the
// Ubuntu components keep their single i18n import.
export type { Bilingual, Lang } from '@/shared/i18n/lang';
export { getLang, onLanguageChanged, pick, setLang, toggleLang };

const UBT: Record<string, Bilingual> = {
  'nav.about': { en: 'About Me', fr: 'À propos' },
  'nav.education': { en: 'Education', fr: 'Formation' },
  'nav.skills': { en: 'Skills', fr: 'Compétences' },
  'nav.projects': { en: 'Projects', fr: 'Projets' },
  'nav.certifications': { en: 'Certifications', fr: 'Certifications' },
  'nav.testimonials': { en: 'Testimonials', fr: 'Témoignages' },
  'nav.services': { en: 'Services', fr: 'Services' },
  'nav.resume': { en: 'Resume', fr: 'CV' },

  'about.myNameIs': { en: 'my name is', fr: "je m'appelle" },
  'about.imA': { en: "I'm a", fr: 'je suis' },
  'about.reach': { en: 'Reach me at', fr: 'Contactez-moi à' },
  'about.reachEnd': { en: '— always happy to talk about new projects.', fr: '— toujours ravi de discuter de nouveaux projets.' },

  'edu.heading': { en: 'Education', fr: 'Formation' },

  'skills.heading': { en: 'Technical Skills', fr: 'Compétences techniques' },
  'skills.worked': {
    en: "I've worked with a wide variety of programming languages & frameworks.",
    fr: "J'ai travaillé avec une grande variété de langages de programmation et de frameworks.",
  },
  'skills.expertise': { en: 'My areas of expertise are', fr: "Mes domaines d'expertise sont" },
  'skills.langTools': { en: 'Languages & Tools', fr: 'Langages & Outils' },
  'skills.frameworks': { en: 'Frameworks & Libraries', fr: 'Frameworks & Bibliothèques' },

  'projects.heading': { en: 'Projects', fr: 'Projets' },
  'certs.heading': { en: 'Certifications', fr: 'Certifications' },
  'testi.heading': { en: 'Testimonials', fr: 'Témoignages' },
  'services.heading': { en: 'Services', fr: 'Services' },

  'resume.notSet': { en: 'Résumé not set', fr: 'CV non défini' },
  'resume.addA': { en: 'Add a', fr: 'Ajoutez un' },
  'resume.in': { en: 'in', fr: 'dans' },
  'resume.toShow': { en: 'to show your résumé here.', fr: 'pour afficher votre CV ici.' },

  'menu.github': { en: 'GitHub Profile', fr: 'Profil GitHub' },
  'menu.follow': { en: 'Follow on', fr: 'Suivre sur' },
  'menu.contact': { en: 'Contact Me', fr: 'Contactez-moi' },
  'menu.reset': { en: 'Reset Ubuntu', fr: 'Réinitialiser Ubuntu' },

  'nav.activities': { en: 'Activities', fr: 'Activités' },

  'status.settings': { en: 'Settings', fr: 'Paramètres' },
  'status.darkMode': { en: 'Dark Mode', fr: 'Mode sombre' },
  'status.lightMode': { en: 'Light Mode', fr: 'Mode clair' },
  'status.lock': { en: 'Lock', fr: 'Verrouiller' },
  'status.power': { en: 'Power Off / Log Out', fr: 'Éteindre / Déconnexion' },

  'lock.unlock': { en: 'Click or Press a key to unlock', fr: 'Cliquez ou appuyez sur une touche pour déverrouiller' },

  'apps.search': { en: 'Type to Search', fr: 'Tapez pour rechercher' },
  'apps.frequent': { en: 'Frequent', fr: 'Fréquents' },
  'apps.all': { en: 'All', fr: 'Toutes' },

  'trash.empty': { en: 'Trash is Empty', fr: 'La corbeille est vide' },
  'trash.title': { en: 'Trash', fr: 'Corbeille' },
  'trash.restore': { en: 'Restore', fr: 'Restaurer' },
  'trash.emptyBtn': { en: 'Empty', fr: 'Vider' },

  'gedit.title': { en: 'Send a Message to Me', fr: 'Envoyez-moi un message' },
  'gedit.send': { en: 'Send', fr: 'Envoyer' },
  'gedit.namePlaceholder': { en: 'Your Email / Name :', fr: 'Votre e-mail / nom :' },
  'gedit.subjectPlaceholder': { en: 'subject (may be a feedback for this website!)', fr: 'sujet (par ex. un retour sur ce site !)' },
  'gedit.messagePlaceholder': { en: 'Message', fr: 'Message' },
  'gedit.sending': { en: 'Sending...', fr: 'Envoi...' },

  'lang.label': { en: 'Language', fr: 'Langue' },

  'cal.notifications': { en: 'Notifications', fr: 'Notifications' },
  'cal.clear': { en: 'Clear', fr: 'Effacer' },
  'cal.noNotifications': { en: 'No Notifications', fr: 'Aucune notification' },
  'cal.today': { en: 'Today', fr: "Aujourd'hui" },
  'cal.worldClock': { en: 'World Clock', fr: 'Horloge mondiale' },
  'cal.weather': { en: 'Weather', fr: 'Météo' },
  'cal.weatherDesc': {
    en: 'Clear sky, then broken clouds. Feels like 23°',
    fr: 'Ciel dégagé, puis nuages épars. Ressenti 23°',
  },
};

const APP_TITLES: Record<string, Bilingual> = {
  'about-me': { en: 'Home', fr: 'Accueil' },
  projects: { en: 'Projects', fr: 'Projets' },
  settings: { en: 'Settings', fr: 'Paramètres' },
  trash: { en: 'Recycle Bin', fr: 'Corbeille' },
  chrome: { en: 'Google Chrome', fr: 'Google Chrome' },
  camera: { en: 'Camera', fr: 'Appareil photo' },
  game: { en: '2048', fr: '2048' },
  music: { en: 'Music', fr: 'Musique' },
  computer: { en: 'My Computer', fr: 'Mon ordinateur' },
};

export const appTitle = (app: { id: string; title: string } | null): string => {
  if (!app) return '';
  const entry = APP_TITLES[app.id];
  return entry ? (entry[getLang()] ?? entry.en) : app.title;
};

export const t = makeTranslator(UBT);

export default { getLang, pick, t, setLang, toggleLang, onLanguageChanged };
