import React, { useMemo, useRef, useState } from 'react';
import { checkURL } from '@/utils/url';
import { socialLinks, safari } from './config/social-links';

const HOME = '__home__';
const SEARCH = safari?.searchEngine || 'https://www.bing.com/search?q=';

interface QuickLink {
    label: string;
    url: string;
    color: string;
    initials: string;
}

function buildQuickLinks(): QuickLink[] {
    const entries: (QuickLink | null)[] = [
        safari?.homepage ? { label: 'Portfolio', url: safari.homepage, color: '#E95420', initials: 'P' } : null,
        socialLinks.github ? { label: 'GitHub', url: socialLinks.github, color: '#24292F', initials: 'GH' } : null,
        socialLinks.linkedin ? { label: 'LinkedIn', url: socialLinks.linkedin, color: '#0A66C2', initials: 'in' } : null,
        socialLinks.upwork ? { label: 'Upwork', url: socialLinks.upwork, color: '#14A800', initials: 'Up' } : null,
        socialLinks.instagram ? { label: 'Instagram', url: socialLinks.instagram, color: '#DD2A7B', initials: 'Ig' } : null,
        { label: 'YouTube', url: 'https://www.youtube.com', color: '#FF0000', initials: 'YT' },
        { label: 'Wikipedia', url: 'https://www.wikipedia.org', color: '#636466', initials: 'W' },
        { label: 'GitHub Search', url: 'https://github.com/search', color: '#000000', initials: '🔍' },
    ];
    return entries.filter((e): e is QuickLink => e !== null).slice(0, 8);
}

// Normalise raw omnibox text into a loadable URL (or a search query URL).
function resolveInput(raw: string): string {
    let url = raw.trim();
    if (!url) return HOME;
    if (checkURL(url)) {
        if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
        return url;
    }
    return `${SEARCH}${encodeURIComponent(url)}`;
}

export function Chrome() {
    const quickLinks = useMemo(buildQuickLinks, []);
    const iframeRef = useRef<HTMLIFrameElement | null>(null);

    const [url, setUrl] = useState<string>(HOME);
    const [omnibox, setOmnibox] = useState<string>('');

    const navigate = (raw: string) => {
        const next = resolveInput(raw);
        setUrl(next);
        setOmnibox(next === HOME ? '' : next);
    };

    const goHome = () => {
        setUrl(HOME);
        setOmnibox('');
    };

    const reload = () => {
        if (iframeRef.current && url !== HOME) {
            // eslint-disable-next-line no-self-assign
            iframeRef.current.src = iframeRef.current.src;
        }
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            navigate((e.target as HTMLInputElement).value);
            (e.target as HTMLInputElement).blur();
        }
    };

    const onHome = url === HOME;

    return (
        <div className="flex h-full w-full flex-col bg-ub-cool-grey">
            {/* Toolbar */}
            <div className="flex items-center gap-1 border-b border-black/40 bg-[#2b2b2b] px-2 py-1.5">
                <ToolbarButton label="Back" disabled onClick={goHome}>
                    <path d="M15 6l-6 6 6 6" />
                </ToolbarButton>
                <ToolbarButton label="Forward" disabled>
                    <path d="M9 6l6 6-6 6" />
                </ToolbarButton>
                <ToolbarButton label="Reload" onClick={reload}>
                    <path d="M4 12a8 8 0 1 1 2.3 5.6M4 20v-4h4" />
                </ToolbarButton>
                <ToolbarButton label="Home" onClick={goHome}>
                    <path d="M4 11l8-7 8 7M6 10v9h12v-9" />
                </ToolbarButton>

                <div className="ml-1 flex flex-1 items-center rounded-full bg-[#1c1c1c] px-3 py-1">
                    <svg viewBox="0 0 24 24" fill="none" className="mr-2 h-3.5 w-3.5 text-gray-400" aria-hidden="true">
                        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
                        <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                    <input
                        value={omnibox}
                        onChange={e => setOmnibox(e.target.value)}
                        onKeyDown={onKeyDown}
                        spellCheck={false}
                        autoComplete="off"
                        placeholder="Search Google or type a URL"
                        aria-label="Address and search bar"
                        className="w-full bg-transparent text-sm text-gray-200 outline-none placeholder:text-gray-500"
                    />
                </div>
            </div>

            {/* Content */}
            {onHome ? (
                <StartPage quickLinks={quickLinks} onSearch={navigate} onOpen={navigate} />
            ) : (
                <iframe
                    ref={iframeRef}
                    src={url}
                    title="Ubuntu Chrome"
                    className="w-full flex-grow bg-white"
                />
            )}
        </div>
    );
}

function ToolbarButton({
    children,
    label,
    onClick,
    disabled,
}: {
    children: React.ReactNode;
    label: string;
    onClick?: () => void;
    disabled?: boolean;
}) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            aria-label={label}
            title={label}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-300 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
        >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                {children}
            </svg>
        </button>
    );
}

function StartPage({
    quickLinks,
    onSearch,
    onOpen,
}: {
    quickLinks: QuickLink[];
    onSearch: (q: string) => void;
    onOpen: (url: string) => void;
}) {
    const [query, setQuery] = useState('');

    return (
        <div className="flex flex-1 flex-col items-center overflow-y-auto bg-[#202124] px-6 pt-16 text-gray-200">
            <div className="mb-7 select-none text-4xl font-medium tracking-tight">
                <span style={{ color: '#4285F4' }}>G</span>
                <span style={{ color: '#EA4335' }}>o</span>
                <span style={{ color: '#FBBC05' }}>o</span>
                <span style={{ color: '#4285F4' }}>g</span>
                <span style={{ color: '#34A853' }}>l</span>
                <span style={{ color: '#EA4335' }}>e</span>
            </div>

            <div className="flex w-full max-w-xl items-center rounded-full border border-white/10 bg-[#303134] px-4 py-2.5 shadow-lg focus-within:border-white/25">
                <svg viewBox="0 0 24 24" fill="none" className="mr-3 h-4 w-4 text-gray-400" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <input
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    onKeyDown={e => {
                        if (e.key === 'Enter' && query.trim()) onSearch(query);
                    }}
                    placeholder="Search Google or type a URL"
                    aria-label="Search"
                    className="w-full bg-transparent text-sm text-gray-100 outline-none placeholder:text-gray-500"
                />
            </div>

            <div className="mt-12 grid w-full max-w-xl grid-cols-4 gap-x-4 gap-y-6 pb-10 sm:grid-cols-4">
                {quickLinks.map(link => (
                    <button
                        key={link.label}
                        onClick={() => onOpen(link.url)}
                        className="group flex flex-col items-center gap-2"
                        title={link.label}
                    >
                        <span
                            className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold text-white shadow transition group-hover:scale-105"
                            style={{ background: link.color }}
                        >
                            {link.initials}
                        </span>
                        <span className="max-w-[4.5rem] truncate text-xs text-gray-300">{link.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Chrome;

export const displayChrome = () => <Chrome />;
