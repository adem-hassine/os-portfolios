import testimonials from '@shared-config/testimonials.json';

export interface TestimonialData {
  id: number;
  image: string;
  name: { en: string; fr: string };
  company: { en: string; fr: string };
  title: { en: string; fr: string };
  country: { en: string; fr: string };
  countryCode: string;
  testimonial: { en: string; fr: string };
  platformImage?: string;
}

/**
 * Client testimonials shown on both desktops. Single source of truth:
 * `shared-config/testimonials.json` (also read by the Ubuntu desktop).
 */
export const testimonialData: TestimonialData[] = testimonials;
