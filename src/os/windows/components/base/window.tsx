import { appsById } from '@/os/windows/apps.config';
import { t } from '@/os/windows/config/i18n';
import { useWindowsStore, type WinState } from '@/os/windows/store';
import React, { useCallback } from 'react';
import { Rnd } from 'react-rnd';
import { AppFrame } from './app-frame';

interface WindowProps {
  win: WinState;
  isFocused: boolean;
}

const MIN_WIDTH = 360;
const MIN_HEIGHT = 260;

/**
 * A Windows 11 style window: rounded corners, a light border, and the
 * minimize / maximize / close caption buttons on the right (close turning red
 * on hover, as in the real shell).
 *
 * Position and size live in the store rather than local state so the taskbar
 * and Start menu can restore, focus and minimize windows from outside.
 */
export function Window({ win, isFocused }: WindowProps) {
  const app = appsById.get(win.id);
  const { closeApp, focusApp, minimizeApp, toggleMaximize, setBounds } = useWindowsStore();

  const handleFocus = useCallback(() => focusApp(win.id), [focusApp, win.id]);

  if (!app) return null;

  // Portfolio windows get the navigation shell; standalone apps get the frame
  // and its buttons only.
  const isPortfolio = app.chrome === 'portfolio';

  // A maximized window fills its parent, which is the desktop area — already
  // inset above the taskbar by Desktop. Percentages only: react-rnd doesn't
  // parse calc(), and silently keeps the previous pixel height if given one.
  const size = win.maximized ? { width: '100%', height: '100%' } : { width: win.width, height: win.height };
  const position = win.maximized ? { x: 0, y: 0 } : { x: win.x, y: win.y };

  return (
    <Rnd
      size={size}
      position={position}
      minWidth={MIN_WIDTH}
      minHeight={MIN_HEIGHT}
      bounds="parent"
      dragHandleClassName="win-titlebar"
      disableDragging={win.maximized}
      enableResizing={!win.maximized}
      onDragStart={handleFocus}
      onResizeStart={handleFocus}
      onDragStop={(_e, d) => setBounds(win.id, { ...win, x: d.x, y: d.y })}
      onResizeStop={(_e, _dir, ref, _delta, pos) =>
        setBounds(win.id, {
          x: pos.x,
          y: pos.y,
          width: parseInt(ref.style.width, 10),
          height: parseInt(ref.style.height, 10),
        })
      }
      style={{ zIndex: win.z, display: win.minimized ? 'none' : 'flex' }}
      className="absolute"
    >
      <div
        onMouseDown={handleFocus}
        className={[
          'win-window flex h-full w-full flex-col overflow-hidden',
          win.maximized ? 'rounded-none' : 'rounded-lg',
          // The focused window gets a stronger shadow and a brighter border,
          // which is how Windows 11 signals the active window.
          isFocused ? 'border border-black/20 shadow-2xl dark:border-white/20' : 'border border-black/10 shadow-lg dark:border-white/10',
        ].join(' ')}
      >
        <TitleBar
          title={win.title ?? app.title}
          icon={app.icon}
          isPortfolio={isPortfolio}
          isMaximized={win.maximized}
          onMinimize={() => minimizeApp(win.id)}
          onToggleMaximize={() => toggleMaximize(win.id)}
          onClose={() => closeApp(win.id)}
        />

        {/*
          Portfolio windows share the navigation shell so only their content
          differs. Standalone apps fill the frame themselves — a sidebar of
          portfolio sections would be noise inside a terminal or a camera.
        */}
        {isPortfolio ? (
          <AppFrame section={app.sidebarSection}>{app.screen(win.params)}</AppFrame>
        ) : (
          <div className="win-content relative min-h-0 flex-1 overflow-y-auto">{app.screen(win.params)}</div>
        )}
      </div>
    </Rnd>
  );
}

interface TitleBarProps {
  title: string;
  icon: string;
  /** Adds the back/forward pair and the search box for navigable windows. */
  isPortfolio: boolean;
  isMaximized: boolean;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
}

/**
 * The shared window header. Every window gets the same bar, height and window
 * buttons; only portfolio windows add the navigation controls, since paging and
 * searching a Terminal or a Camera would do nothing.
 */
function TitleBar({ title, icon, isPortfolio, isMaximized, onMinimize, onToggleMaximize, onClose }: TitleBarProps) {
  return (
    <div className="win-titlebar win-titlebar--glass flex h-12 shrink-0 select-none items-center gap-3 px-3">
      {isPortfolio ? (
        // History arrows. The shell keeps no per-window history, so they page
        // the content pane instead — the one thing here that can genuinely go
        // back and forward.
        <div className="flex items-center gap-1 text-slate-700 dark:text-slate-200">
          <NavArrow label={t('home.back')} direction="back" />
          <NavArrow label={t('home.forward')} direction="forward" />
        </div>
      ) : (
        <img src={icon} alt="" aria-hidden className="h-4 w-4 shrink-0 object-contain" />
      )}

      <span className="truncate text-[13px] font-medium text-slate-800 dark:text-white">{title}</span>
      {isPortfolio && <TitleBarSearch />}

      <div className="ml-auto flex h-full items-center gap-2 pl-2">
        <DotButton label="Minimize" color="#17b34a" onClick={onMinimize}>
          <path d="M4 9h10" />
        </DotButton>
        <DotButton label={isMaximized ? 'Restore' : 'Maximize'} color="#f0a020" onClick={onToggleMaximize}>
          <rect x="5" y="5" width="8" height="8" rx="1.5" />
        </DotButton>
        <DotButton label="Close" color="#e8453c" onClick={onClose}>
          <path d="M5.8 5.8l6.4 6.4M12.2 5.8l-6.4 6.4" />
        </DotButton>
      </div>
    </div>
  );
}

/**
 * Finds the pane that actually scrolls beneath this title bar. An app can nest
 * its own `.win-content` scroller inside the window's (the Home window does,
 * so its sidebar stays put), so pick the first one with something to scroll
 * rather than assuming the outermost.
 */
function contentPane(el: HTMLElement | null): HTMLElement | null {
  const root = el?.closest('.win-titlebar')?.parentElement;
  const panes = [...(root?.querySelectorAll<HTMLElement>('.win-content') ?? [])];
  return panes.find(pane => pane.scrollHeight > pane.clientHeight) ?? panes[0] ?? null;
}

/** Pages the window's content a screenful in either direction. */
function NavArrow({ label, direction }: { label: string; direction: 'back' | 'forward' }) {
  const scroll = (e: React.MouseEvent<HTMLButtonElement>) => {
    const pane = contentPane(e.currentTarget);
    if (!pane) return;
    pane.scrollBy({ top: direction === 'back' ? -pane.clientHeight : pane.clientHeight, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onMouseDown={e => e.stopPropagation()}
      onClick={scroll}
      className="flex h-7 w-7 items-center justify-center rounded transition-colors hover:bg-black/[0.06] dark:hover:bg-white/10"
    >
      <svg
        viewBox="0 0 24 24"
        className={['h-4 w-4', direction === 'forward' ? 'rotate-180' : ''].join(' ')}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/**
 * The centred search box from the design. Ctrl+K focuses it and submitting
 * scrolls to the first heading in the window that matches, which is the useful
 * thing a search can do against a single scrolling page.
 */
function TitleBarSearch() {
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const jumpToMatch = () => {
    const query = inputRef.current?.value.trim().toLowerCase();
    if (!query) return;
    const pane = contentPane(inputRef.current);
    const headings = pane?.querySelectorAll('h1, h2, h3');
    const match = [...(headings ?? [])].find(h => h.textContent?.toLowerCase().includes(query));
    match?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <form
      onMouseDown={e => e.stopPropagation()}
      onSubmit={e => {
        e.preventDefault();
        jumpToMatch();
      }}
      className="mx-auto flex w-full max-w-[390px] items-center gap-2 rounded-full bg-black/[0.13] px-4 py-2 transition-colors focus-within:bg-black/[0.17] dark:bg-white/[0.09] dark:focus-within:bg-white/[0.13]"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        placeholder={t('home.search')}
        aria-label={t('home.search')}
        className="min-w-0 flex-1 bg-transparent text-[13px] text-slate-800 outline-none placeholder:text-slate-500 dark:text-white dark:placeholder:text-slate-400"
      />
      <kbd className="shrink-0 rounded-md bg-black/[0.12] px-2 py-0.5 text-[11px] text-slate-600 dark:bg-white/10 dark:text-slate-300">
        Ctrl K
      </kbd>
    </form>
  );
}

interface DotButtonProps {
  label: string;
  color: string;
  onClick: () => void;
  /** The glyph stroked inside the circle, in a 0 0 18 18 viewBox. */
  children: React.ReactNode;
}

/**
 * The round caption button the design uses on the navigator chrome: a filled
 * circle with its action drawn inside, rather than a bare dot.
 */
function DotButton({ label, color, onClick, children }: DotButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onMouseDown={e => e.stopPropagation()}
      onClick={onClick}
      style={{ backgroundColor: color }}
      className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-white transition-opacity hover:opacity-80"
    >
      <svg
        viewBox="0 0 18 18"
        className="h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden
      >
        {children}
      </svg>
    </button>
  );
}

export default Window;
