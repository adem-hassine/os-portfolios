import { makeTranslator, type Bilingual } from '@/shared/i18n/lang';

/**
 * Every user-facing string the Windows shell owns — the greeter, the taskbar,
 * quick settings and the Home window. The language plumbing itself is shared
 * (`@/shared/i18n/lang`); only this table belongs to Windows.
 */
const WIN: Record<string, Bilingual> = {
  'lock.hint': { en: 'Touch ID or Enter Password', fr: 'Touch ID ou saisissez le mot de passe' },
  'boot.loading': { en: 'Starting Windows', fr: 'Démarrage de Windows' },

  'taskbar.weather': { en: 'Weather', fr: 'Météo' },
  'taskbar.partlySunny': { en: 'Partly sunny', fr: 'Partiellement ensoleillé' },

  'quick.title': { en: 'Quick settings', fr: 'Paramètres rapides' },
  'quick.lightMode': { en: 'Light Mode', fr: 'Mode clair' },
  'quick.darkMode': { en: 'Dark Mode', fr: 'Mode sombre' },
  'quick.auto': { en: 'Auto', fr: 'Auto' },
  'quick.brightness': { en: 'Brightness', fr: 'Luminosité' },
  'quick.volume': { en: 'Volume', fr: 'Volume' },
  'quick.mute': { en: 'Mute', fr: 'Muet' },
  'quick.audioSettings': { en: 'More audio settings', fr: 'Plus de paramètres audio' },

  'home.nav.home': { en: 'Home', fr: 'Accueil' },
  'home.nav.about': { en: 'About', fr: 'À propos' },
  'home.nav.projects': { en: 'Projects', fr: 'Projets' },
  'home.nav.experience': { en: 'Experience', fr: 'Expérience' },
  'home.nav.skills': { en: 'Skills', fr: 'Compétences' },
  'home.nav.services': { en: 'Services', fr: 'Services' },
  'home.nav.blog': { en: 'Blog', fr: 'Blog' },
  'home.nav.contact': { en: 'Contact', fr: 'Contact' },
  'home.shortcuts': { en: 'Shortcuts', fr: 'Raccourcis' },
  'home.settings': { en: 'Settings', fr: 'Paramètres' },
  'home.theme': { en: 'Theme', fr: 'Thème' },
  'home.available': { en: 'Available for work', fr: 'Disponible pour missions' },
  'home.search': { en: 'Search anything...', fr: 'Rechercher…' },
  'home.back': { en: 'Back', fr: 'Retour' },
  'home.forward': { en: 'Forward', fr: 'Suivant' },

  'home.greeting': { en: "Hi, I'm", fr: 'Bonjour, je suis' },
  'home.intro': {
    en: 'I build exceptional digital experiences with clean code and creative design.',
    fr: 'Je conçois des expériences numériques exceptionnelles avec un code propre et un design créatif.',
  },
  'home.viewWork': { en: 'View My Work', fr: 'Voir mes projets' },
  'home.downloadCv': { en: 'Download CV', fr: 'Télécharger le CV' },
  'home.cvUnavailable': {
    en: 'Set resumeUrl in shared-config/profile.json to enable this',
    fr: 'Renseignez resumeUrl dans shared-config/profile.json pour l’activer',
  },
  'home.viewAll': { en: 'View all', fr: 'Tout voir' },

  'home.nowPlaying': { en: 'Now Playing', fr: 'Lecture en cours' },
  'home.currentlyWorking': { en: 'Currently working on', fr: 'Projet en cours' },
  'home.featured': { en: 'Featured Projects', fr: 'Projets à la une' },
  'home.toolsBadge': { en: 'Tools & Services', fr: 'Outils & Services' },
  'home.toolsTitle': { en: 'Smart Tools, Lasting Impact', fr: 'Des outils intelligents, un impact durable' },
  'home.toolsSubtitle': {
    en: 'Delivering services that merge technology, creativity, and strategy for measurable success.',
    fr: 'Des services qui allient technologie, créativité et stratégie pour un succès mesurable.',
  },
  'home.certifications': { en: 'Certifications', fr: 'Certifications' },
  'home.verified': { en: 'Verified', fr: 'Vérifié' },
  'home.clientsTitle': { en: 'What Clients Say', fr: 'Ce que disent les clients' },
  'home.faqBadge': { en: 'FAQ', fr: 'FAQ' },
  'home.faqTitle': { en: 'Answers at Your Fingertips', fr: 'Des réponses à portée de main' },
  'home.faqSubtitle': {
    en: 'Find quick answers to common questions and everything you need before getting started.',
    fr: 'Trouvez rapidement des réponses aux questions courantes et tout ce qu’il faut savoir avant de commencer.',
  },

  'home.weather.sunny': { en: 'Sunny', fr: 'Ensoleillé' },
  'home.day.thu': { en: 'THU', fr: 'JEU' },
  'home.day.fri': { en: 'FRI', fr: 'VEN' },
  'home.day.sat': { en: 'SAT', fr: 'SAM' },
  'home.day.sun': { en: 'SUN', fr: 'DIM' },

  'projects.title': { en: 'My Work', fr: 'Mes réalisations' },
  'projects.subtitle': {
    en: 'Handpicked projects showcasing my full-stack expertise',
    fr: 'Une sélection de projets illustrant mon expertise full-stack',
  },
  'projects.all': { en: 'All', fr: 'Tous' },
  'projects.web': { en: 'Web Apps', fr: 'Applications web' },
  'projects.api': { en: 'APIs', fr: 'APIs' },
  'projects.devops': { en: 'DevOps', fr: 'DevOps' },
  'projects.dashboard': { en: 'Dashboards', fr: 'Tableaux de bord' },
  'projects.empty': {
    en: 'No projects in this category yet.',
    fr: 'Aucun projet dans cette catégorie pour le moment.',
  },

  'details.role': { en: 'Role', fr: 'Rôle' },
  'details.timeline': { en: 'Timeline', fr: 'Durée' },
  'details.status': { en: 'Status', fr: 'Statut' },
  'details.overview': { en: 'Project Overview', fr: 'Aperçu du projet' },
  'details.achievements': { en: 'Project Key Skills & Achievements:', fr: 'Compétences clés et réalisations :' },
  'details.techStack': { en: 'Tech Stack', fr: 'Stack technique' },
  'details.challenge': { en: 'The Challenge', fr: 'Le défi' },

  'contact.title': { en: 'Get', fr: 'Restons' },
  'contact.titleAccent': { en: 'In Touch', fr: 'en contact' },
  'contact.intro': {
    en: "I'm always open to discussing new opportunities, collaborations, or just having a friendly chat about technology and design.",
    fr: 'Je suis toujours ouvert aux nouvelles opportunités, aux collaborations, ou simplement à un échange amical autour de la technologie et du design.',
  },
  'contact.email': { en: 'Email', fr: 'E-mail' },
  'contact.linkedin': { en: 'LinkedIn', fr: 'LinkedIn' },
  'contact.github': { en: 'GitHub', fr: 'GitHub' },
  'contact.location': { en: 'Location', fr: 'Localisation' },
  'contact.availableBadge': { en: 'Currently Available', fr: 'Actuellement disponible' },
  'contact.availableTitle': { en: 'Open to new opportunities', fr: 'Ouvert aux nouvelles opportunités' },
  'contact.availableBody': {
    en: "I'm currently available for full-time positions, freelance projects, and interesting collaborations.",
    fr: 'Je suis actuellement disponible pour des postes à temps plein, des missions freelance et des collaborations intéressantes.',
  },

  'home.soon': { en: 'Coming soon', fr: 'Bientôt disponible' },
  'home.soonBody': {
    en: 'This section lives in its own app for now — open it from the desktop or the Start menu.',
    fr: 'Cette section vit dans sa propre application pour l’instant — ouvrez-la depuis le bureau ou le menu Démarrer.',
  },
};

export const t = makeTranslator(WIN);

// Re-exported so Windows components have one i18n import rather than two.
export { getLang, onLanguageChanged, pick, setLang, toggleLang, type Bilingual, type Lang } from '@/shared/i18n/lang';
