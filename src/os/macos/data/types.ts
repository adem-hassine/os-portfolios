/**
 * Type definitions for shared data structures.
 * Import these in components to ensure type-safe data access.
 */

export interface LocalizedField {
  en: string;
  fr: string;
}

export interface TestimonialData {
  id: number;
  name: LocalizedField;
  company: LocalizedField;
  title: LocalizedField;
  country: LocalizedField;
  countryCode: string;
  testimonial: LocalizedField;
}

export interface CertificationData {
  id: number;
  title: LocalizedField;
  description: LocalizedField;
  badge: string;
  link?: string;
}

export interface ServiceTool {
  icon: string;
  technology: string;
}

export interface ServiceCategory {
  category: string;
  services: ServiceTool[];
  snippet?: CodeSnippet;
}

export interface ProjectData {
  id: number;
  projectName: string;
  description: LocalizedField;
  overview: LocalizedField;
  categoryServices: ServiceCategory[];
  gallery?: string[];
  // Add other fields as needed
}

export interface CodeSnippet {
  category: string;
  title: string;
  code: string;
  language: string;
}
