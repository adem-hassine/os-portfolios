import { Spinner } from '@/shared/components';
import { Suspense, type ReactNode } from 'react';

export const RouteFallback = () => (
  <div className="h-screen w-screen flex items-center justify-center bg-black text-white">
    <Spinner size="lg" color="#ffffff" message="Loading view..." />
  </div>
);

/** Wrap a lazy route element so it shows the shared loading screen. */
export const suspended = (node: ReactNode) => <Suspense fallback={<RouteFallback />}>{node}</Suspense>;
