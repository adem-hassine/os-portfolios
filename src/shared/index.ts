/**
 * Shared Utilities & Components Export Hub
 * Centralized exports for easy importing across the app
 */

// Performance & Optimization
export {
  debounce,
  lazyLoadImages,
  measurePerformance,
  memoize,
  observeFID,
  observeLCP,
  preloadImages,
  rafDebounce,
  throttle,
} from './utils/performance';

// Security & Validation
export { RateLimiter, generateCSRFToken, isValidEmail, isValidURL, sanitizeHTML, sanitizeInput, validateInput } from './utils/security';
export type { ValidationRule } from './utils/security';

// SEO & Accessibility
export { a11y, generateStructuredData, setSEOMeta } from './utils/seo-a11y';
export type { SEOConfig } from './utils/seo-a11y';

// Carousel Keys
export { getCarouselItemKey, getDotKey } from './utils/carouselKeys';

// UI Components
export { ErrorBoundary } from './components/ErrorBoundary';
export { Badge, Button, Card, Input } from './components/ui/index';
export { Spinner } from './components/Spinner';
