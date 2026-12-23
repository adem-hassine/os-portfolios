import { useState, useEffect } from 'react';
import { t, getLang, pick } from '@/shared/apps/config/i18n';
import { SEED_NOTIFICATIONS, WORLD_CLOCKS, type NotificationIcon, type UbuntuNotification } from '../../config/calendar';
import { useAudioContext } from '@/providers/AudioProvider';

interface CalendarCardProps {
	visible: boolean;
}

const GRID_CELLS = 42; // 6 weeks × 7 days

// Shared class fragments kept out of the JSX to avoid repetition.
const ICON_BTN = 'flex items-center justify-center cursor-pointer rounded-full text-[#cfd3da] transition hover:bg-white/10 hover:scale-110 active:scale-95';

function NotificationGlyph({ icon }: { icon: NotificationIcon }) {
	if (icon === 'alarm') {
		return (
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
				<circle cx="12" cy="13" r="8" />
				<path d="M12 9v4l2 2" />
				<path d="M5 3 2 6M22 6l-3-3" />
			</svg>
		);
	}
	return (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<rect x="3" y="5" width="18" height="14" rx="2" />
			<path d="m3 7 9 6 9-6" />
		</svg>
	);
}

export default function CalendarCard({ visible }: CalendarCardProps) {
	// `now` drives the header/world-clock times; `viewDate` is the month the
	// calendar grid is currently showing (independent of today).
	const [now, setNow] = useState(() => new Date());
	const [viewDate, setViewDate] = useState(() => new Date());
	const [notifications, setNotifications] = useState<UbuntuNotification[]>(SEED_NOTIFICATIONS);
	const { audioState, controls, currentTrack } = useAudioContext();

	useEffect(() => {
		const id = setInterval(() => setNow(new Date()), 30 * 1000);
		return () => clearInterval(id);
	}, []);

	const locale = getLang() === 'fr' ? 'fr-FR' : 'en-US';
	const fmt = (options: Intl.DateTimeFormatOptions, date: Date = now) =>
		new Intl.DateTimeFormat(locale, options).format(date);

	const year = viewDate.getFullYear();
	const month = viewDate.getMonth();

	// Monday-first weekday header (Jan 1 2024 is a Monday).
	const weekdays = Array.from({ length: 7 }, (_, i) => fmt({ weekday: 'narrow' }, new Date(2024, 0, 1 + i)));

	// Build the grid: leading days from the previous month, this month, then
	// trailing days from the next month — all greyed except the current month.
	const startWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
	const gridStart = new Date(year, month, 1 - startWeekday);
	const cells = Array.from({ length: GRID_CELLS }, (_, i) => {
		const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
		return {
			date,
			inMonth: date.getMonth() === month,
			isToday:
				date.getFullYear() === now.getFullYear() &&
				date.getMonth() === now.getMonth() &&
				date.getDate() === now.getDate(),
		};
	});

	const tzTime = (tz: string) => fmt({ hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz });

	const changeMonth = (delta: number) => setViewDate(new Date(year, month + delta, 1));
	const goToday = () => setViewDate(new Date());
	const dismiss = (id: number) => setNotifications((list) => list.filter((n) => n.id !== id));

	return (
		// Viewport-centered shade (GNOME drops this panel from the top bar). The
		// outer flex wrapper owns the horizontal centering so the inner panel is
		// free to run the shared `animateShow` entrance animation.
		<div className={'fixed top-9 inset-x-0 z-50 flex justify-center px-2' + (visible ? '' : ' pointer-events-none')}>
			<div
				className={
					'w-[min(40rem,calc(100vw-1rem))] overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#0d0d10] text-[#e9eaee] shadow-[0_20px_60px_rgba(0,0,0,0.6),0_1px_0_rgba(255,255,255,0.04)_inset]' +
					(visible ? ' visible animateShow' : ' invisible')
				}
			>
				<div className="flex flex-col sm:flex-row">
					{/* Left column — now playing + notifications */}
					<div className="w-full p-[18px] border-b border-white/[0.07] sm:w-1/2 sm:border-b-0 sm:border-r">
						<div className="mb-[18px] flex items-center gap-3">
							<img
								className="h-[46px] w-[46px] shrink-0 rounded-[10px] bg-gradient-to-br from-[#667eea] to-[#764ba2] object-cover shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
								src={currentTrack.image}
								alt={currentTrack.title}
								draggable="false"
							/>
							<div className="min-w-0 flex-1">
								<div className="truncate text-[13px] font-semibold text-[#f4f5f7]">{currentTrack.title}</div>
								<div className="mt-px truncate text-[11px] text-[#9298a3]">{currentTrack.artist}</div>
							</div>
							<div className="flex items-center gap-0.5">
								<button type="button" className={ICON_BTN + ' h-7 w-7'} onClick={() => void controls.prevTrack()} aria-label="previous track">
									<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
										<path d="M6 5h2v14H6zM20 5v14L9 12z" />
									</svg>
								</button>
								<button
									type="button"
									className={ICON_BTN + ' h-[30px] w-[30px] bg-white/10 hover:bg-white/20'}
									onClick={() => void controls.toggle()}
									aria-label={audioState.isPlaying ? 'pause' : 'play'}
								>
									{audioState.isPlaying ? (
										<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
											<rect x="6" y="5" width="4" height="14" rx="1" />
											<rect x="14" y="5" width="4" height="14" rx="1" />
										</svg>
									) : (
										<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
											<path d="M7 4v16l13-8z" />
										</svg>
									)}
								</button>
								<button type="button" className={ICON_BTN + ' h-7 w-7'} onClick={() => void controls.nextTrack()} aria-label="next track">
									<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
										<path d="M16 5h2v14h-2zM4 5l11 7L4 19z" />
									</svg>
								</button>
							</div>
						</div>

						<div className="mb-3 flex items-center justify-between">
							<span className="text-[15px] font-semibold tracking-[-0.01em] text-[#f4f5f7]">{t('cal.notifications')}</span>
							{notifications.length > 0 && (
								<button
									type="button"
									className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[13px] text-[#9298a3] transition hover:bg-white/10 hover:text-[#f4f5f7]"
									onClick={() => setNotifications([])}
									title={t('cal.clear')}
									aria-label={t('cal.clear')}
								>
									✕
								</button>
							)}
						</div>

						{notifications.length === 0 ? (
							<div className="flex h-[140px] items-center justify-center text-[13px] text-[#9298a3]">{t('cal.noNotifications')}</div>
						) : (
							<ul>
								{notifications.map((n) => (
									<li key={n.id} className="group relative mb-2 flex items-start gap-[11px] rounded-[12px] bg-white/[0.06] p-3 transition hover:bg-white/10">
										<span className="mt-px shrink-0 text-[#b9bec7]">
											<NotificationGlyph icon={n.icon} />
										</span>
										<div className="min-w-0">
											<p className="text-[13px] font-semibold text-[#f4f5f7]">{pick(n.title)}</p>
											<p className="mt-0.5 text-[12px] leading-[1.4] text-[#a7acb5]">{pick(n.body)}</p>
										</div>
										<button
											type="button"
											className="absolute right-1.5 top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[11px] text-[#9298a3] opacity-0 transition hover:bg-white/[0.14] hover:text-[#f4f5f7] group-hover:opacity-100"
											onClick={() => dismiss(n.id)}
											aria-label={t('cal.clear')}
										>
											✕
										</button>
									</li>
								))}
							</ul>
						)}
					</div>

					{/* Right column — calendar, world clock, weather */}
					<div className="w-full p-[18px] sm:w-1/2">
						<div className="text-[26px] font-light leading-[1.1] text-[#c8ccd3]">{fmt({ weekday: 'long' })}</div>
						<div className="mt-0.5 text-[20px] font-semibold text-[#f4f5f7]">
							{now.getDate()} {fmt({ month: 'long', year: 'numeric' })}
						</div>

						<div className="mb-1.5 mt-[14px] flex items-center justify-between">
							<button
								type="button"
								className="flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-md text-base text-[#cfd3da] transition hover:bg-white/10"
								onClick={() => changeMonth(-1)}
								aria-label="previous month"
							>
								‹
							</button>
							<button
								type="button"
								className="cursor-pointer rounded-md px-2 py-0.5 text-[14px] font-semibold capitalize text-[#f4f5f7] transition hover:text-ubb-orange"
								onClick={goToday}
								title={t('cal.today')}
							>
								{fmt({ month: 'long', year: 'numeric' }, viewDate)}
							</button>
							<button
								type="button"
								className="flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-md text-base text-[#cfd3da] transition hover:bg-white/10"
								onClick={() => changeMonth(1)}
								aria-label="next month"
							>
								›
							</button>
						</div>

						<div className="grid grid-cols-7 gap-0.5">
							{weekdays.map((w, i) => (
								<div key={i} className="py-1 text-center text-[11px] text-[#7f858f]">
									{w}
								</div>
							))}
						</div>

						<div className="mt-0.5 grid grid-cols-7 gap-0.5">
							{cells.map(({ date, inMonth, isToday }, i) => (
								<div key={i} className="flex items-center justify-center">
									<span
										className={
											'flex h-7 w-7 items-center justify-center rounded-full text-[12px] ' +
											(isToday ? 'bg-ubb-orange font-semibold text-white' : inMonth ? 'text-[#dfe2e7]' : 'text-[#5c616b]')
										}
									>
										{date.getDate()}
									</span>
								</div>
							))}
						</div>

						<div className="mt-4 border-t border-white/[0.07] pt-3">
							<div className="mb-2 text-[14px] font-semibold text-[#f4f5f7]">{t('cal.worldClock')}</div>
							{WORLD_CLOCKS.map((c) => (
								<div key={c.tz} className="flex items-center justify-between py-0.5 text-[12px]">
									<span className="text-[#9298a3]">{pick(c.city)}</span>
									<span className="tabular-nums">{tzTime(c.tz)}</span>
								</div>
							))}
						</div>

						<div className="mt-4 border-t border-white/[0.07] pt-3">
							<div className="mb-2 text-[14px] font-semibold text-[#f4f5f7]">{t('cal.weather')}</div>
							<p className="text-[12px] leading-[1.45] text-[#a7acb5]">{t('cal.weatherDesc')}</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
