interface UpdateToastProps {
  onReload: () => void;
  onDismiss: () => void;
}

/**
 * Small non-intrusive banner shown when a new cached version is ready.
 */
export function UpdateToast({ onReload, onDismiss }: UpdateToastProps) {
  return (
    <div className="fixed bottom-4 left-1/2 z-[9999] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white shadow-2xl backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold">Update ready</p>
          <p className="text-sm text-white/70">A new version is cached and ready to use.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
          >
            Later
          </button>
          <button
            type="button"
            onClick={onReload}
            className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-950 hover:bg-white/90"
          >
            Reload
          </button>
        </div>
      </div>
    </div>
  );
}
