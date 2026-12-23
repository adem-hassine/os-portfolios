/**
 * Performance Optimization Utilities
 * Debounce, throttle, memoization for better app performance
 */

/**
 * Debounce function - delay execution until calls stop
 * Useful for search input, resize handlers
 */
export const debounce = <T extends (...args: any[]) => any>(fn: T, delay: number): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Throttle function - limit execution frequency
 * Useful for scroll, mouse move events
 */
export const throttle = <T extends (...args: any[]) => any>(fn: T, limit: number): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
};

/**
 * Memoize function results
 * Cache expensive computations
 */
export const memoize = <T extends (...args: any[]) => any>(fn: T): T => {
  const cache = new Map();

  return ((...args: Parameters<T>) => {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);
    cache.set(key, result);
    return result;
  }) as T;
};

/**
 * Request animation frame debounce
 * Better for visual updates than setTimeout
 */
export const rafDebounce = <T extends (...args: any[]) => any>(fn: T): ((...args: Parameters<T>) => void) => {
  let frameId: number;

  return (...args: Parameters<T>) => {
    cancelAnimationFrame(frameId);
    frameId = requestAnimationFrame(() => fn(...args));
  };
};

/**
 * Lazy load images
 */
export const lazyLoadImages = (selector = 'img[data-src]'): IntersectionObserver | null => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      }
    });
  });

  document.querySelectorAll(selector).forEach(img => {
    observer.observe(img);
  });

  return observer;
};

/**
 * Preload images for better UX
 */
export const preloadImages = (urls: string[]): Promise<HTMLImageElement[]> => {
  return Promise.all(
    urls.map(
      url =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
          img.src = url;
        }),
    ),
  );
};

/**
 * Measure performance
 */
export const measurePerformance = (label: string): (() => number) => {
  const startTime = performance.now();

  return () => {
    const endTime = performance.now();
    const duration = endTime - startTime;
    console.log(`${label}: ${duration.toFixed(2)}ms`);
    return duration;
  };
};

/**
 * Calculate LCP (Largest Contentful Paint)
 */
export const observeLCP = (callback: (lcp: number) => void): PerformanceObserver | null => {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) {
    return null;
  }

  try {
    const observer = new PerformanceObserver(list => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1] as any;
      callback(lastEntry.renderTime || lastEntry.loadTime);
    });

    observer.observe({ entryTypes: ['largest-contentful-paint'] });
    return observer;
  } catch (e) {
    console.error('LCP observer error:', e);
    return null;
  }
};

/**
 * Calculate FID (First Input Delay)
 */
export const observeFID = (callback: (fid: number) => void): PerformanceObserver | null => {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) {
    return null;
  }

  try {
    const observer = new PerformanceObserver(list => {
      list.getEntries().forEach((entry: any) => {
        callback(entry.processingDuration);
      });
    });

    observer.observe({ entryTypes: ['first-input'] });
    return observer;
  } catch (e) {
    console.error('FID observer error:', e);
    return null;
  }
};
