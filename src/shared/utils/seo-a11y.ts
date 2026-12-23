/**
 * SEO & Meta Tag Management
 */

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  ogSiteName?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  twitterCard?: string;
  canonical?: string;
  author?: string;
  publishedDate?: string;
  modifiedDate?: string;
}

export const setSEOMeta = (config: SEOConfig): void => {
  // Set title
  document.title = config.title;

  // Set or update meta tags
  const updateOrCreateMetaTag = (name: string, content: string, isProperty = false) => {
    const attr = isProperty ? 'property' : 'name';
    let meta = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;

    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attr, name);
      document.head.appendChild(meta);
    }

    meta.content = content;
  };

  updateOrCreateMetaTag('description', config.description);

  if (config.keywords) {
    updateOrCreateMetaTag('keywords', config.keywords);
  }

  if (config.author) {
    updateOrCreateMetaTag('author', config.author);
  }

  // Open Graph
  if (config.ogImage) {
    updateOrCreateMetaTag('og:image', config.ogImage, true);
  }

  updateOrCreateMetaTag('og:type', config.ogType || 'website', true);
  updateOrCreateMetaTag('og:title', config.ogTitle || config.title, true);
  updateOrCreateMetaTag('og:description', config.ogDescription || config.description, true);
  updateOrCreateMetaTag('og:url', config.canonical || window.location.href, true);

  if (config.ogSiteName) {
    updateOrCreateMetaTag('og:site_name', config.ogSiteName, true);
  }

  updateOrCreateMetaTag('twitter:card', config.twitterCard || 'summary_large_image');
  updateOrCreateMetaTag('twitter:title', config.twitterTitle || config.ogTitle || config.title);
  updateOrCreateMetaTag('twitter:description', config.twitterDescription || config.ogDescription || config.description);

  if (config.twitterImage || config.ogImage) {
    updateOrCreateMetaTag('twitter:image', config.twitterImage || config.ogImage || '');
  }

  // Canonical URL
  if (config.canonical) {
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = config.canonical;
  }

  // Published/Modified dates
  if (config.publishedDate) {
    updateOrCreateMetaTag('article:published_time', config.publishedDate, true);
  }

  if (config.modifiedDate) {
    updateOrCreateMetaTag('article:modified_time', config.modifiedDate, true);
  }
};

/**
 * Generate structured data (Schema.org JSON-LD)
 */
export const generateStructuredData = (type: 'Person' | 'Organization' | 'Article', data: Record<string, any>): void => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  });

  // Remove old structured data
  const oldScript = document.querySelector('script[type="application/ld+json"]');
  if (oldScript) {
    oldScript.remove();
  }

  document.head.appendChild(script);
};

/**
 * Accessibility Utilities
 */

export const a11y = {
  /**
   * Announce screen reader message
   */
  announce: (message: string, priority: 'polite' | 'assertive' = 'polite'): void => {
    let liveRegion = document.querySelector(`[role="status"][aria-live="${priority}"]`) as HTMLElement;

    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.setAttribute('role', 'status');
      liveRegion.setAttribute('aria-live', priority);
      liveRegion.className = 'sr-only'; // Hide visually but keep for screen readers
      document.body.appendChild(liveRegion);
    }

    liveRegion.textContent = message;
  },

  /**
   * Trap focus within element (for modals)
   */
  trapFocus: (element: HTMLElement): (() => void) => {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ) as NodeListOf<HTMLElement>;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    element.addEventListener('keydown', handleKeyDown);

    // Return cleanup function
    return () => element.removeEventListener('keydown', handleKeyDown);
  },

  /**
   * Skip link for keyboard navigation
   */
  createSkipLink: (href: string, text = 'Skip to main content'): HTMLElement => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = text;
    link.className =
      'sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:p-2 focus:bg-blue-500 focus:text-white';
    return link;
  },

  /**
   * Check color contrast (WCAG AA: 4.5:1 for text)
   */
  getContrastRatio: (foreground: string, background: string): number => {
    const getLuminance = (color: string): number => {
      const rgb = parseInt(color.replace('#', ''), 16);
      const r = (rgb >> 16) & 0xff;
      const g = (rgb >> 8) & 0xff;
      const b = (rgb >> 0) & 0xff;

      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return luminance <= 0.03928 ? luminance / 12.92 : Math.pow((luminance + 0.055) / 1.055, 2.4);
    };

    const l1 = getLuminance(foreground);
    const l2 = getLuminance(background);

    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);

    return (lighter + 0.05) / (darker + 0.05);
  },
};
