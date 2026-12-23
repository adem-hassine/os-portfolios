import certifications from '@shared-config/certifications.json';
import faq from '@shared-config/faq.json';
import projects from '@shared-config/projects.json';
import services from '@shared-config/services.json';
import testimonials from '@shared-config/testimonials.json';

/**
 * Portfolio content for the Windows shell, read straight from `shared-config/`
 * so every OS shell shows the same projects, services and testimonials without
 * depending on each other.
 */
export { certifications, faq, projects, services, testimonials };

/**
 * Split a service's comma-separated `technologies` string into trimmed chips.
 * Empty segments are dropped so a trailing comma in the JSON doesn't render an
 * empty pill.
 */
export const techChips = (technologies: string): string[] =>
  String(technologies ?? '')
    .split(',')
    .map(tech => tech.trim())
    .filter(Boolean);
