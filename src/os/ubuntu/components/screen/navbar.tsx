import { useState } from 'react';
import Clock from '../util components/clock';
import Status from '../util components/status';
import StatusCard from '../util components/status_card';
import CalendarCard from '../util components/calendar_card';
import { t, getLang, setLang } from '@/shared/apps/config/i18n';

// Supported UI languages for the Ubuntu desktop. Add new entries here and the
// dropdown scales automatically — no more hard-coded two-button toggle.
const LANGUAGES = [
	{ code: 'en', label: 'English' },
	{ code: 'fr', label: 'Français' },
];

interface NavbarProps {
	shutDown: () => void;
	lockScreen: () => void;
}

export default function Navbar({ shutDown, lockScreen }: NavbarProps) {
	const [statusCard, setStatusCard] = useState(false);
	const [langMenu, setLangMenu] = useState(false);
	const [calendarCard, setCalendarCard] = useState(false);

	const selectLang = (code: string) => {
		setLang(code);
		setLangMenu(false);
	};

	return (
		<div className="main-navbar-vp absolute top-0 right-0 w-screen shadow-md flex flex-nowrap justify-between items-center bg-ubuntu-taskbar text-ubuntu-chrome-text text-sm select-none z-50">
			<div
				tabIndex={0}
				className={
					'pl-3 pr-3 outline-none transition duration-100 ease-in-out border-b-2 border-transparent focus:border-ubb-orange py-1 '
				}
			>
				{t('nav.activities')}
			</div>
			<div
				id="date-time-bar"
				className="relative pl-2 pr-2 text-xs md:text-sm transition duration-100 ease-in-out border-b-2 border-transparent py-1"
			>
				<button
					type="button"
					aria-haspopup="true"
					aria-expanded={calendarCard}
					onClick={() => setCalendarCard((s) => !s)}
					className="outline-none focus-visible:border-ubb-orange cursor-pointer"
				>
					<Clock />
				</button>
				{calendarCard && (
					// Click-away backdrop, mirroring the status card's open/close model.
					<div className="fixed inset-0 z-40" onClick={() => setCalendarCard(false)} />
				)}
				<CalendarCard visible={calendarCard} />
			</div>
			<div id="language-toggle" title={t('lang.label')} className="relative flex items-center mr-1 select-none">
				<button
					type="button"
					onClick={() => setLangMenu((s) => !s)}
					className="flex items-center px-2 py-0.5 text-xs rounded outline-none cursor-pointer hover:bg-ub-warm-grey hover:bg-opacity-20"
				>
					<span className="mr-1 opacity-70">🌐</span>
					<span className="font-bold text-ubuntu-chrome-text">{getLang().toUpperCase()}</span>
					<span className="ml-1 text-ubuntu-chrome-text-muted text-[10px]">▾</span>
				</button>
				{langMenu && (
					<>
						{/* click-away backdrop */}
						<div className="fixed inset-0 z-40" onClick={() => setLangMenu(false)} />
						<div className="absolute top-full right-0 mt-1 z-50 min-w-[9rem] py-1 rounded-md bg-ubuntu-dropdown text-ubuntu-chrome-text shadow-lg border border-ubuntu-chrome-border">
							{LANGUAGES.map((l) => (
								<button
									key={l.code}
									type="button"
									onClick={() => selectLang(l.code)}
									className="flex items-center gap-2 w-full px-3 py-1.5 text-left text-xs outline-none cursor-pointer hover:bg-ub-warm-grey hover:bg-opacity-20"
								>
									<span className="w-3 text-ubt-green">{getLang() === l.code ? '✓' : ''}</span>
									<span className="font-mono">{l.code.toUpperCase()}</span>
									<span>{l.label}</span>
								</button>
							))}
						</div>
					</>
				)}
			</div>
			<div
				id="status-bar"
				className="relative pr-3 pl-3 transition duration-100 ease-in-out border-b-2 border-transparent py-1"
			>
				<button
					type="button"
					aria-haspopup="true"
					aria-expanded={statusCard}
					onClick={() => setStatusCard((s) => !s)}
					className="outline-none focus-visible:border-ubb-orange cursor-pointer"
				>
					<Status />
				</button>
				{statusCard && (
					// Click-away backdrop — a single toggle-driven open/close cycle so the
					// menu can always be reopened (the previous focus-based open left the
					// trigger focused, so onFocus never re-fired on the next click).
					<div className="fixed inset-0 z-40" onClick={() => setStatusCard(false)} />
				)}
				<StatusCard shutDown={shutDown} lockScreen={lockScreen} visible={statusCard} />
			</div>
		</div>
	);
}
