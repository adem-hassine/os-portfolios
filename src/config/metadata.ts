/** Shared build-time and runtime defaults for portfolio metadata. */
export function resolveMetadata(env: Record<string, unknown>) {
  const value = (key: string) => {
    const entry = env[key];
    return typeof entry === 'string' ? entry : '';
  };
  const appName = value('VITE_APP_NAME') || 'Freelancer Portfolio';
  const siteTitle = value('VITE_SITE_TITLE') || appName;
  const description = value('VITE_SITE_DESC') || 'Professional Freelancer Portfolio';
  const siteUrl = value('VITE_SITE_URL') || 'https://example.com';
  const image = value('VITE_OG_IMAGE') || `${siteUrl.replace(/\/$/, '')}/og/portfolio-og.png`;
  const ogTitle = value('VITE_OG_TITLE') || siteTitle;
  const ogDescription = value('VITE_OG_DESC') || description;
  return {
    VITE_APP_NAME: appName,
    VITE_APP_VERSION: value('VITE_APP_VERSION') || '1.0.0',
    VITE_SITE_NAME: value('VITE_SITE_NAME') || appName,
    VITE_SITE_TITLE: siteTitle,
    VITE_SITE_AUTHOR: value('VITE_SITE_AUTHOR') || 'Zoe Parker',
    VITE_SITE_URL: siteUrl,
    VITE_SITE_DESC: description,
    VITE_SITE_KEYWORDS: value('VITE_SITE_KEYWORDS') || 'freelancer, developer, portfolio',
    VITE_OG_TITLE: ogTitle,
    VITE_OG_DESC: ogDescription,
    VITE_OG_IMAGE: image,
    VITE_OG_TYPE: value('VITE_OG_TYPE') || 'website',
    VITE_TWITTER_TITLE: value('VITE_TWITTER_TITLE') || ogTitle,
    VITE_TWITTER_DESC: value('VITE_TWITTER_DESC') || ogDescription,
    VITE_TWITTER_IMAGE: value('VITE_TWITTER_IMAGE') || image,
    VITE_TWITTER_CARD: value('VITE_TWITTER_CARD') || 'summary_large_image',
  };
}
