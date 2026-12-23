/**
 * Environment configuration utility
 * Handles all environment variables with proper typing and defaults
 */

export interface AppConfig {
  enableI18n: boolean;
  enableProfiling: boolean;
  appName: string;
  appVersion: string;
  devMode: boolean;
}

/**
 * Get boolean value from environment variable
 */
const getBooleanEnv = (key: string, defaultValue: boolean = false): boolean => {
  const value = import.meta.env[key];
  if (value === undefined) return defaultValue;
  return value === 'true' || value === '1';
};

/**
 * Get string value from environment variable
 */
const getStringEnv = (key: string, defaultValue: string = ''): string => {
  return import.meta.env[key] || defaultValue;
};

/**
 * Application configuration object
 */
export const appConfig: AppConfig = {
  enableI18n: getBooleanEnv('VITE_ENABLE_I18N', true),
  enableProfiling: getBooleanEnv('VITE_ENABLE_PROFILING', false),
  appName: getStringEnv('VITE_APP_NAME', 'Freelancer Portfolio'),
  appVersion: getStringEnv('VITE_APP_VERSION', '1.0.0'),
  devMode: getBooleanEnv('VITE_DEV_MODE', import.meta.env.DEV),
};

/**
 * Log configuration in development mode
 */
if (appConfig.devMode) {
  console.log('🔧 App Configuration:', appConfig);
}
