/**
 * Environment Configuration
 * Centralized app configuration with validation
 */

import { resolveMetadata } from './metadata';

export interface AppConfig {
  // General
  env: 'development' | 'production' | 'test';
  appName: string;
  appVersion: string;

  // Features
  enableI18n: boolean;
  enableAnalytics: boolean;
  enableServiceWorker: boolean;
  enableOfflineMode: boolean;

  // API
  apiBaseUrl: string;
  apiTimeout: number;

  // Security
  enableCSP: boolean;
  csrfProtection: boolean;
  rateLimitRequests: number;
  rateLimitWindow: number;

  // Performance
  enableImageOptimization: boolean;
  lazyLoadThreshold: string;
  preloadCriticalImages: boolean;

  // SEO
  siteUrl: string;
  siteName: string;
  siteDescription: string;
  siteKeywords: string;
  siteAuthor: string;
  siteTitle: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: 'website' | 'article' | 'profile';
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  twitterCard: string;

  // Monitoring
  enableErrorTracking: boolean;
  errorTrackingUrl?: string;
  enablePerformanceMonitoring: boolean;

  // Debug
  debug: boolean;
}

// Validate required environment variables
const requiredEnvVars = ['VITE_APP_NAME', 'VITE_APP_VERSION', 'VITE_SITE_URL'];

const validateEnv = (): void => {
  if (import.meta.env.PROD) {
    const missing = requiredEnvVars.filter(v => !import.meta.env[v]);
    if (missing.length > 0) {
      console.error(`Missing required environment variables: ${missing.join(', ')}`);
    }
  }
};

// Parse environment variables
export const loadConfig = (): AppConfig => {
  validateEnv();
  const metadata = resolveMetadata(import.meta.env);

  return {
    env: (import.meta.env.MODE as any) || 'development',
    appName: metadata.VITE_APP_NAME,
    appVersion: metadata.VITE_APP_VERSION,

    enableI18n: import.meta.env.VITE_ENABLE_I18N !== 'false',
    enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    enableServiceWorker: import.meta.env.VITE_ENABLE_SW !== 'false',
    enableOfflineMode: import.meta.env.VITE_ENABLE_OFFLINE !== 'false',

    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
    apiTimeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10),

    enableCSP: import.meta.env.VITE_ENABLE_CSP !== 'false',
    csrfProtection: import.meta.env.VITE_CSRF_PROTECTION !== 'false',
    rateLimitRequests: parseInt(import.meta.env.VITE_RATE_LIMIT_REQUESTS || '10', 10),
    rateLimitWindow: parseInt(import.meta.env.VITE_RATE_LIMIT_WINDOW || '60000', 10),

    enableImageOptimization: import.meta.env.VITE_ENABLE_IMG_OPT !== 'false',
    lazyLoadThreshold: import.meta.env.VITE_LAZY_LOAD_THRESHOLD || '50px',
    preloadCriticalImages: import.meta.env.VITE_PRELOAD_IMAGES === 'true',

    siteUrl: metadata.VITE_SITE_URL,
    siteName: metadata.VITE_SITE_NAME,
    siteDescription: metadata.VITE_SITE_DESC,
    siteKeywords: metadata.VITE_SITE_KEYWORDS,
    siteAuthor: metadata.VITE_SITE_AUTHOR,
    siteTitle: metadata.VITE_SITE_TITLE,
    ogTitle: metadata.VITE_OG_TITLE,
    ogDescription: metadata.VITE_OG_DESC,
    ogImage: metadata.VITE_OG_IMAGE,
    ogType: metadata.VITE_OG_TYPE as AppConfig['ogType'],
    twitterTitle: metadata.VITE_TWITTER_TITLE,
    twitterDescription: metadata.VITE_TWITTER_DESC,
    twitterImage: metadata.VITE_TWITTER_IMAGE,
    twitterCard: metadata.VITE_TWITTER_CARD,

    enableErrorTracking: import.meta.env.VITE_ENABLE_ERROR_TRACKING === 'true',
    errorTrackingUrl: import.meta.env.VITE_ERROR_TRACKING_URL,
    enablePerformanceMonitoring: import.meta.env.VITE_ENABLE_PERF_MONITORING === 'true',

    debug: import.meta.env.MODE === 'development',
  };
};

// Export singleton config instance
export const appConfig = loadConfig();
