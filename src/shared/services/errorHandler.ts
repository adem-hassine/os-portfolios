/**
 * Global Error Handler
 * Centralized error tracking and logging
 */

export interface ErrorLog {
  id: string;
  timestamp: Date;
  message: string;
  stack?: string;
  source: 'react' | 'promise' | 'event' | 'api';
  severity: 'low' | 'medium' | 'high' | 'critical';
  context?: Record<string, any>;
  userId?: string;
}

class ErrorHandler {
  private logs: ErrorLog[] = [];
  private maxLogs = 50;
  private observers: ((log: ErrorLog) => void)[] = [];

  constructor() {
    this.setupGlobalHandlers();
  }

  private setupGlobalHandlers(): void {
    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', event => {
      this.log(event.reason as Error, 'promise', 'high');
    });

    // Handle uncaught errors
    window.addEventListener('error', event => {
      this.log(event.error || new Error(event.message), 'event', 'high');
    });
  }

  /**
   * Log an error
   */
  log(
    error: Error | string,
    source: ErrorLog['source'] = 'event',
    severity: ErrorLog['severity'] = 'medium',
    context?: Record<string, any>,
  ): ErrorLog {
    const message = error instanceof Error ? error.message : String(error);
    const stack = error instanceof Error ? error.stack : undefined;

    const log: ErrorLog = {
      id: `error-${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      message,
      stack,
      source,
      severity,
      context,
    };

    this.logs.push(log);

    // Keep logs array bounded
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // Notify observers
    this.observers.forEach(observer => observer(log));

    // Log to console in development
    if (import.meta.env.DEV) {
      console.error(`[${severity.toUpperCase()}] ${source}:`, message, stack);
    }

    // Send to monitoring service if configured
    this.sendToMonitoring(log);

    return log;
  }

  /**
   * Subscribe to error logs
   */
  subscribe(observer: (log: ErrorLog) => void): () => void {
    this.observers.push(observer);

    // Return unsubscribe function
    return () => {
      this.observers = this.observers.filter(o => o !== observer);
    };
  }

  /**
   * Get all logged errors
   */
  getLogs(): ErrorLog[] {
    return [...this.logs];
  }

  /**
   * Clear logs
   */
  clearLogs(): void {
    this.logs = [];
  }

  /**
   * Send error to monitoring service
   */
  private sendToMonitoring(log: ErrorLog): void {
    // Implement Sentry, LogRocket, or other service integration
    const config = (window as any).__APP_CONFIG__;

    if (config?.enableErrorTracking && config?.errorTrackingUrl) {
      // Example: Send to monitoring service
      fetch(config.errorTrackingUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(log),
      }).catch(() => {
        // Silently fail to avoid infinite loops
      });
    }
  }
}

export const errorHandler = new ErrorHandler();

// Also expose to window for debugging
if (import.meta.env.DEV) {
  (window as any).__errorHandler = errorHandler;
}
