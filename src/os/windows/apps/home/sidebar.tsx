import { links } from '@/config';
import { HOME_ICONS, HOME_SECTIONS, HOME_SHORTCUTS } from '@/os/windows/config/home';
import { t } from '@/os/windows/config/i18n';
import profile from '@/os/windows/config/profile';
import { resolveThemeMode } from '@/os/windows/config/wallpapers';
import { useWindowsStore } from '@/os/windows/store';

interface SidebarProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

/**
 * The home window's left rail: identity card, the section list, external
 * shortcuts, then settings and the theme switch.
 *
 * Every glyph in `/windows/home/icons` is a white PNG drawn for the dark
 * sidebar, so the light theme inverts them (see `.home-icon` in windows.css).
 */
export function Sidebar({ activeId, onNavigate }: SidebarProps) {
  // The same switch quick settings uses, so the shell and this window can't
  // end up showing different themes.
  const themeMode = useWindowsStore(s => s.themeMode);
  const toggleTheme = useWindowsStore(s => s.toggleThemeMode);
  const { socialLinks } = links;

  const shortcutHref = (key: string) => {
    if (key === 'email') return `mailto:${profile.email}`;
    return (socialLinks as Record<string, string | undefined>)[key];
  };

  return (
    <nav className="flex h-full w-[200px] shrink-0 flex-col overflow-y-auto border-r border-black/[0.06] bg-white/45 px-3 py-4 dark:border-white/10 dark:bg-black/25">
      <div className="mb-4 flex items-center gap-2.5 px-1">
        <img src={profile.avatar} alt="" aria-hidden className="h-11 w-11 shrink-0 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-slate-900 dark:text-white">{profile.name}</p>
          <p className="truncate text-[11px] text-slate-600 dark:text-slate-400">{profile.role}</p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden />
            {t('home.available')}
          </p>
        </div>
      </div>

      <ul className="flex flex-col gap-0.5">
        {HOME_SECTIONS.map(section => (
          <li key={section.id}>
            <button
              type="button"
              onClick={() => onNavigate(section.id)}
              aria-current={activeId === section.id ? 'page' : undefined}
              className={`home-nav-item ${activeId === section.id ? 'is-active' : ''}`}
            >
              <img src={section.icon} alt="" aria-hidden className="home-icon h-[18px] w-[18px] shrink-0 object-contain" />
              {t(section.labelKey)}
            </button>
          </li>
        ))}
      </ul>

      <p className="mb-1 mt-5 px-3 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {t('home.shortcuts')}
      </p>
      <ul className="flex flex-col gap-0.5">
        {HOME_SHORTCUTS.map(shortcut => {
          const href = shortcutHref(shortcut.linkKey);
          if (!href) return null;
          return (
            <li key={shortcut.id}>
              <a
                href={href}
                target={shortcut.linkKey === 'email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="home-nav-item"
              >
                <img src={shortcut.icon} alt="" aria-hidden className="home-icon h-[18px] w-[18px] shrink-0 object-contain" />
                {shortcut.label}
              </a>
            </li>
          );
        })}
      </ul>

      <ul className="mt-5 flex flex-col gap-0.5 border-t border-black/[0.06] pt-3 dark:border-white/10">
        <li>
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className={`home-nav-item ${activeId === 'settings' ? 'is-active' : ''}`}
          >
            <img src={HOME_ICONS.settings} alt="" aria-hidden className="home-icon h-[18px] w-[18px] shrink-0 object-contain" />
            {t('home.settings')}
          </button>
        </li>
        <li>
          <button type="button" onClick={toggleTheme} aria-label={t('home.theme')} className="home-nav-item">
            <img src={HOME_ICONS.theme} alt="" aria-hidden className="home-icon h-[18px] w-[18px] shrink-0 object-contain" />
            {t('home.theme')}
            <span className="ml-auto text-[11px] capitalize opacity-70">{resolveThemeMode(themeMode)}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Sidebar;
