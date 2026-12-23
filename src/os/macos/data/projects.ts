import {
  AzureIcon,
  DockerIcon,
  GitlabIcon,
  HuggingFaceIcon,
  JavaIcon,
  JavascriptIcon,
  KubernetesIcon,
  MavenIcon,
  NextJsIcon,
  OpenAIIcon,
  PostgreSQLIcon,
  PythonIcon,
  ReactIcon,
  RedisIcon,
  SpringBootIcon,
  TerraformIcon,
  TypescriptIcon,
} from '@/assets/images';
import i18n from '@/i18n';
import projectFacts from '@shared-config/projects.json';

export interface DeprecatedService {
  title: string;
  desc: string;
  img: string;
}

export interface ServiceCategory {
  category: Category;
  snippet?: Snippet;
  services: Service[];
}

export interface Service {
  technology: string;
  icon: string;
}

export interface Snippet {
  category: Category;
  title: string;
  code: string;
  language: string;
}

export interface LocalizedContent {
  en: string;
  fr: string;
}

type Category = 'Backend' | 'Frontend' | 'Database' | 'DevOps' | 'AI' | 'Security' | 'Tools' | 'Design';

export interface Project {
  id: string;
  overviewImage: string;
  companyName: string;
  projectName: string;
  projectColor: string;
  sector: string;
  gallery: string[];
  title: string;
  startDate: string;
  endDate: string;
  type: 'WEB' | 'MOBILE';
  liveLink?: string;
  iosLink?: string;
  androidLink?: string;
  readme: LocalizedContent;
  skills?: string[];
  publishedDate?: string;
  categoryServices: ServiceCategory[];
}

/**
 * Structured project facts (name, sector, dates, skills, imagery, summary) are
 * the single source of truth in `shared-config/projects.json`, shared with the
 * Ubuntu desktop. The long-form bilingual README markdown and the icon-decorated
 * technology categories below are a macOS-only enhancement, keyed by project id.
 */
interface ProjectFacts {
  id: string;
  projectName: string;
  projectColor: string;
  sector: string;
  title: string;
  startDate: string;
  endDate: string;
  type: 'WEB' | 'MOBILE';
  liveLink?: string;
  skills: string[];
  overviewImage: string;
  gallery: string[];
  summary: LocalizedContent;
}

const facts = projectFacts as unknown as ProjectFacts[];

const ownerName = i18n.t('hero.name', { lng: 'en', ns: 'pages' });

type ProjectExtra = Pick<Project, 'readme' | 'categoryServices'>;

const PROJECT_EXTRAS: Record<string, ProjectExtra> = {
  'portfolio-os': {
    readme: {
      en: `
## Software Developer
**${ownerName}**
*Jan 2025 – Apr 2026*

### Overview
Personal portfolio website designed to present software projects, technical strengths, and contact channels in a clean, modern experience.

### Key Skills & Achievements
- 🎯 Built a responsive portfolio with clear content hierarchy and strong visual polish
- ⚡ Optimized the experience for fast loading, accessibility, and mobile screens
- 🧩 Structured reusable sections for projects, certifications, and contact details
- 🚀 Shipped a mock portfolio that feels like a real personal brand site

### Tech Stack
#### Frontend: React, TypeScript, Next.js
#### DevOps: Docker, Azure
#### AI: OpenAI
`,
      fr: `
## Développeur Logiciel
**${ownerName}**
*Jan 2025 – Avr 2026*

### Vue d'ensemble
Site portfolio personnel conçu pour présenter les projets logiciels, les compétences techniques et les moyens de contact dans une expérience moderne et épurée.

### Compétences clés & réalisations
- 🎯 Création d'un portfolio responsive avec une hiérarchie visuelle claire et moderne
- ⚡ Optimisation pour le chargement rapide, l'accessibilité et les écrans mobiles
- 🧩 Structuration de sections réutilisables pour les projets, certifications et contacts
- 🚀 Livraison d'un faux portfolio qui ressemble à un vrai site de marque personnelle

### Stack technique
#### Frontend: React, TypeScript, Next.js
#### DevOps: Docker, Azure
#### AI: OpenAI
`,
    },
    categoryServices: [
      {
        category: 'Frontend',
        services: [
          { technology: 'React', icon: ReactIcon },
          { technology: 'TypeScript', icon: TypescriptIcon },
          { technology: 'Next.js', icon: NextJsIcon },
        ],
      },
      {
        category: 'DevOps',
        services: [
          { technology: 'Docker', icon: DockerIcon },
          { technology: 'Azure', icon: AzureIcon },
          { technology: 'Terraform', icon: TerraformIcon },
        ],
      },
      {
        category: 'AI',
        services: [{ technology: 'OpenAI', icon: OpenAIIcon }],
      },
    ],
  },
  taskflow: {
    readme: {
      en: `
## Full Stack Developer
**TaskFlow**
*Mar 2024 – Nov 2025*

### Overview
Task management SaaS focused on helping small teams organize work, automate follow-ups, and keep stakeholders aligned.

### Key Skills & Achievements
- 🗂 Designed a clean task board, filters, and status-driven workflow
- 🔔 Added reminder automation and activity notifications
- 📈 Built reporting views to track delivery and team throughput
- 🔐 Implemented secure sign-in and role-based access patterns

### Tech Stack
#### Backend: Java, Spring Boot, Maven
#### Frontend: React, JavaScript
#### Database: PostgreSQL, Redis
`,
      fr: `
## Développeur Full Stack
**TaskFlow**
*Mars 2024 – Nov 2025*

### Vue d'ensemble
SaaS de gestion des tâches conçu pour aider les petites équipes à organiser leur travail, automatiser les relances et garder tous les intervenants alignés.

### Compétences clés & réalisations
- 🗂 Conception d'un tableau de tâches clair, avec filtres et workflow par statut
- 🔔 Ajout d'automatisations de relance et de notifications d'activité
- 📈 Création de vues de reporting pour suivre la livraison et le débit des équipes
- 🔐 Mise en place d'une authentification sécurisée et de rôles d'accès

### Stack technique
#### Backend: Java, Spring Boot, Maven
#### Frontend: React, JavaScript
#### Database: PostgreSQL, Redis
`,
    },
    categoryServices: [
      {
        category: 'Backend',
        services: [
          { technology: 'Java', icon: JavaIcon },
          { technology: 'Spring Boot', icon: SpringBootIcon },
          { technology: 'Maven', icon: MavenIcon },
        ],
      },
      {
        category: 'Frontend',
        services: [
          { technology: 'React', icon: ReactIcon },
          { technology: 'JavaScript', icon: JavascriptIcon },
        ],
      },
      {
        category: 'Database',
        services: [
          { technology: 'PostgreSQL', icon: PostgreSQLIcon },
          { technology: 'Redis', icon: RedisIcon },
        ],
      },
    ],
  },
  'insight-board': {
    readme: {
      en: `
## Backend Engineer
**Insight Board**
*Aug 2023 – Feb 2025*

### Overview
Analytics dashboard for tracking product usage, business KPIs, and scheduled exports across multiple stakeholders.

### Key Skills & Achievements
- 📊 Delivered interactive dashboards with drill-down views and filters
- ⏱ Added scheduled report generation and CSV export workflows
- 🔄 Built API layers for data aggregation and client-specific metrics
- 🧪 Added automated checks to keep analytics output reliable

### Tech Stack
#### Frontend: TypeScript, Next.js
#### Backend: Java, Spring Boot, Maven
#### DevOps: Kubernetes, Terraform, GitLab CI/CD
#### Database: PostgreSQL
`,
      fr: `
## Ingénieur Backend
**Insight Board**
*Août 2023 – Fév 2025*

### Vue d'ensemble
Tableau de bord analytique pour suivre l'usage produit, les KPI métier et les exports planifiés pour plusieurs parties prenantes.

### Compétences clés & réalisations
- 📊 Livraison de tableaux de bord interactifs avec filtres et vues détaillées
- ⏱ Ajout de génération planifiée de rapports et d'exports CSV
- 🔄 Construction de couches API pour l'agrégation de données et les métriques client
- 🧪 Mise en place de contrôles automatiques pour fiabiliser les indicateurs

### Stack technique
#### Frontend: TypeScript, Next.js
#### Backend: Java, Spring Boot, Maven
#### DevOps: Kubernetes, Terraform, GitLab CI/CD
#### Database: PostgreSQL
`,
    },
    categoryServices: [
      {
        category: 'Frontend',
        services: [
          { technology: 'TypeScript', icon: TypescriptIcon },
          { technology: 'Next.js', icon: NextJsIcon },
        ],
      },
      {
        category: 'DevOps',
        services: [
          { technology: 'Kubernetes', icon: KubernetesIcon },
          { technology: 'Terraform', icon: TerraformIcon },
          { technology: 'GitLab CI/CD', icon: GitlabIcon },
        ],
      },
      {
        category: 'Database',
        services: [{ technology: 'PostgreSQL', icon: PostgreSQLIcon }],
      },
    ],
  },
  'studio-kit': {
    readme: {
      en: `
## Frontend Engineer
**Studio Kit**
*Feb 2022 – Jul 2023*

### Overview
Design system and documentation hub built to keep UI components consistent across multiple software products.

### Key Skills & Achievements
- 🎨 Built reusable components and layout primitives for rapid product delivery
- 🧭 Defined tokens, spacing, and typography patterns for consistent screens
- 📝 Created documentation pages to help teams adopt the system quickly
- 🧪 Validated visual updates with iterative feedback and small releases

### Tech Stack
#### Frontend: React, TypeScript
#### DevOps: Docker, Azure
#### AI: OpenAI
`,
      fr: `
## Ingénieur Frontend
**Studio Kit**
*Fév 2022 – Juil 2023*

### Vue d'ensemble
Système de design et hub de documentation conçus pour garantir la cohérence des composants UI sur plusieurs produits logiciels.

### Compétences clés & réalisations
- 🎨 Construction de composants réutilisables et de primitives de mise en page pour accélérer la livraison
- 🧭 Définition des tokens, espacements et typographies pour des écrans cohérents
- 📝 Création de pages de documentation pour faciliter l'adoption par les équipes
- 🧪 Validation des évolutions visuelles via des retours itératifs et de petites livraisons

### Stack technique
#### Frontend: React, TypeScript
#### DevOps: Docker, Azure
#### AI: OpenAI
`,
    },
    categoryServices: [
      {
        category: 'Frontend',
        services: [
          { technology: 'React', icon: ReactIcon },
          { technology: 'TypeScript', icon: TypescriptIcon },
        ],
      },
      {
        category: 'DevOps',
        services: [
          { technology: 'Docker', icon: DockerIcon },
          { technology: 'Azure', icon: AzureIcon },
        ],
      },
      {
        category: 'AI',
        services: [{ technology: 'OpenAI', icon: OpenAIIcon }],
      },
    ],
  },
  'nimbus-ai': {
    readme: {
      en: `
## AI Engineer
**Nimbus AI**
*May 2024 – Mar 2026*

### Overview
Conversational AI assistant for teams — context-aware chat, document grounding, and workflow shortcuts wired into the tools they already use.

### Key Skills & Achievements
- 🤖 Built a chat interface with streaming responses and rich message rendering
- 📚 Added retrieval-augmented grounding over uploaded docs and team knowledge
- 🔌 Shipped integrations with internal tools so users can act, not just ask
- 🛡 Layered prompt-injection guards and per-tenant rate limits

### Tech Stack
#### Backend: Python, OpenAI, Hugging Face
#### Frontend: Next.js, TypeScript, React
#### Database: PostgreSQL, Redis
#### DevOps: Docker, Kubernetes
`,
      fr: `
## Ingénieur IA
**Nimbus AI**
*Mai 2024 – Mars 2026*

### Vue d'ensemble
Assistant IA conversationnel pour les équipes — chat contextuel, ancrage documentaire et raccourcis de workflow connectés aux outils déjà utilisés.

### Compétences clés & réalisations
- 🤖 Construction d'une interface de chat avec réponses en streaming et rendu enrichi
- 📚 Ajout d'un ancrage RAG sur les documents importés et la base de connaissances équipe
- 🔌 Livraison d'intégrations avec les outils internes pour passer à l'action, pas seulement poser des questions
- 🛡 Mise en place de garde-fous contre l'injection de prompt et de limites par tenant

### Stack technique
#### Backend: Python, OpenAI, Hugging Face
#### Frontend: Next.js, TypeScript, React
#### Database: PostgreSQL, Redis
#### DevOps: Docker, Kubernetes
`,
    },
    categoryServices: [
      {
        category: 'AI',
        services: [
          { technology: 'OpenAI', icon: OpenAIIcon },
          { technology: 'Hugging Face', icon: HuggingFaceIcon },
        ],
      },
      {
        category: 'Backend',
        services: [{ technology: 'Python', icon: PythonIcon }],
      },
      {
        category: 'Frontend',
        services: [
          { technology: 'Next.js', icon: NextJsIcon },
          { technology: 'TypeScript', icon: TypescriptIcon },
          { technology: 'React', icon: ReactIcon },
        ],
      },
      {
        category: 'Database',
        services: [
          { technology: 'PostgreSQL', icon: PostgreSQLIcon },
          { technology: 'Redis', icon: RedisIcon },
        ],
      },
      {
        category: 'DevOps',
        services: [
          { technology: 'Docker', icon: DockerIcon },
          { technology: 'Kubernetes', icon: KubernetesIcon },
        ],
      },
    ],
  },
};

export const PROJECTS: Project[] = facts.map(f => {
  const extra = PROJECT_EXTRAS[f.id];
  return {
    id: f.id,
    overviewImage: f.overviewImage,
    companyName: ownerName,
    projectName: f.projectName,
    projectColor: f.projectColor,
    sector: f.sector,
    gallery: f.gallery,
    title: f.title,
    startDate: f.startDate,
    endDate: f.endDate,
    type: f.type,
    liveLink: f.liveLink,
    readme: extra.readme,
    skills: f.skills,
    categoryServices: extra.categoryServices,
  };
});

export const snippets: Snippet[] = [
  {
    category: 'Backend',
    code: `// ⚠️ VULNERABLE CODE
Runtime.getRuntime()
.exec(userInput);

// ✅ SECURE APPROACH
ProcessBuilder pb = new ProcessBuilder();
pb.command("safe-command", "--param");
Process p = pb.start();`,
    title: 'Remote Code Execution (RCE)',
    language: 'java',
  },
  {
    category: 'Frontend',
    code: `// ⚠️ VULNERABLE CODE
innerHTML = userInput;

// ✅ SECURE APPROACH
textContent = DOMPurify.sanitize(userInput);
// Use React's JSX auto-escaping`,
    title: 'Cross-Site Scripting (XSS)',
    language: 'javascript',
  },
  {
    category: 'Database',
    code: `-- ⚠️ VULNERABLE CODE
SELECT * FROM users WHERE id = '\${userId}';

-- ✅ SECURE APPROACH
SELECT * FROM users WHERE id = ?;
-- Use parameterized queries`,
    title: 'SQL Injection',
    language: 'sql',
  },
  {
    category: 'DevOps',
    code: `# ⚠️ VULNERABLE DOCKERFILE
FROM ubuntu:latest
RUN apt-get update
USER root

# ✅ SECURE APPROACH
FROM ubuntu:22.04-slim
RUN apt-get update && apt-get clean
USER 1001`,
    title: 'Container Security',
    language: 'dockerfile',
  },
  {
    category: 'Security',
    code: `// ⚠️ VULNERABLE CODE
if (password === storedPassword) {
    return "authenticated";
}

// ✅ SECURE APPROACH
if (bcrypt.compare(password, hashedPassword)) {
    return jwt.sign({user}, secret, {expiresIn: '1h'});
}`,
    title: 'Authentication Security',
    language: 'javascript',
  },
  {
    category: 'AI',
    code: `# ⚠️ VULNERABLE CODE
prompt = f"Translate: {user_input}"

# ✅ SECURE APPROACH
prompt = sanitize_input(user_input)
response = model.generate(
    prompt,
    max_tokens=100,
    temperature=0.1
)`,
    title: 'Prompt Injection',
    language: 'python',
  },
];
