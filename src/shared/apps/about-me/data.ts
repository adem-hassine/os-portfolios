import type { IconName } from '../_shared/icons';
import { L } from '../_shared/l10n';

export const boxAccent = (i: number): string =>
  i % 2 === 0 ? 'bg-neutral-900 text-white' : 'bg-orange-500 text-white';

export const SERVICE_ICONS: IconName[] = ['backend', 'cloud', 'chart', 'monitor', 'shield', 'pulse'];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: L('What types of projects do you work on?', 'Sur quels types de projets travaillez-vous ?'),
    a: L(
      'From backend APIs and cloud infrastructure to full web platforms and AI-powered products — anything where solid engineering matters.',
      'Des API backend et de l’infrastructure cloud aux plateformes web complètes et produits IA — tout ce qui demande une ingénierie solide.',
    ),
  },
  {
    q: L('Are you available for freelance work?', 'Êtes-vous disponible pour du freelance ?'),
    a: L(
      'Yes. I take on freelance and contract engagements, part-time or full-time, depending on scope and timeline.',
      'Oui. J’accepte des missions freelance et en contrat, à temps partiel ou complet, selon le périmètre et le calendrier.',
    ),
  },
  {
    q: L('What is your preferred tech stack?', 'Quelle est votre stack technique préférée ?'),
    a: L(
      'Backend with Python/Java and Node, frontend with React & TypeScript, and DevOps with Docker, Kubernetes and the major clouds.',
      'Backend en Python/Java et Node, frontend en React & TypeScript, et DevOps avec Docker, Kubernetes et les principaux clouds.',
    ),
  },
  {
    q: L('How do you handle project communication?', 'Comment gérez-vous la communication de projet ?'),
    a: L(
      'Clear, frequent updates over your channel of choice, with async summaries and demos at every milestone.',
      'Des points clairs et fréquents sur votre canal préféré, avec des résumés asynchrones et des démos à chaque étape.',
    ),
  },
  {
    q: L('Do you offer post-launch support?', 'Proposez-vous un support après lancement ?'),
    a: L(
      'Absolutely — monitoring, bug fixes, and iterative improvements can be included through a support agreement.',
      'Absolument — monitoring, corrections et améliorations itératives peuvent être inclus via un contrat de support.',
    ),
  },
  {
    q: L('Can you work with existing teams and tooling?', 'Pouvez-vous travailler avec des équipes et outils existants ?'),
    a: L(
      'Yes. I integrate smoothly into existing teams, codebases, and workflows, adapting to your conventions and tooling.',
      'Oui. Je m’intègre facilement aux équipes, bases de code et workflows existants, en m’adaptant à vos conventions.',
    ),
  },
];
