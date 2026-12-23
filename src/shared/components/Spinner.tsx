interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  fullScreen?: boolean;
  message?: string;
}

const sizeMap = {
  sm: 'w-6 h-6',
  md: 'w-10 h-10',
  lg: 'w-16 h-16',
};

/**
 * Loading Spinner Component
 * Provides consistent loading UI across the app
 */
export function Spinner({ size = 'md', color = '#667eea', fullScreen = false, message = 'Loading...' }: SpinnerProps) {
  const spinnerContent = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`${sizeMap[size]} border-4 border-gray-200 rounded-full animate-spin`}
        style={{
          borderTopColor: color,
          borderRightColor: color,
          borderBottomColor: 'transparent',
          borderLeftColor: color,
        }}
        role="status"
        aria-label="Loading"
      >
        <span className="sr-only">Loading</span>
      </div>
      {message && <p className="text-gray-600 text-sm">{message}</p>}
    </div>
  );

  if (fullScreen) {
    return <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">{spinnerContent}</div>;
  }

  return spinnerContent;
}
