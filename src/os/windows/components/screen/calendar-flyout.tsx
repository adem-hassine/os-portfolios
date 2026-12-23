import { getLang } from '@/os/windows/config/i18n';
import { useMemo, useState } from 'react';
import { Flyout } from '../base/flyout';

interface CalendarFlyoutProps {
  isLight: boolean;
  onClose: () => void;
}

const PANEL_WIDTH = 344;
/** A month grid is always six rows, so the panel never changes height. */
const WEEKS = 6;

const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const isSameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

/**
 * The calendar that opens from the taskbar clock: the selected date, then a
 * month grid with the days either side of the month greyed out and today
 * marked with a filled circle.
 */
export function CalendarFlyout({ isLight, onClose }: CalendarFlyoutProps) {
  const today = useMemo(() => new Date(), []);
  const [selected, setSelected] = useState(today);
  const [month, setMonth] = useState(() => startOfMonth(today));
  const [expanded, setExpanded] = useState(true);

  const locale = getLang() === 'fr' ? 'fr-FR' : 'en-US';

  // Six weeks starting on the Sunday on or before the 1st, which is what makes
  // the leading/trailing greyed-out days appear.
  const days = useMemo(() => {
    const first = startOfMonth(month);
    const gridStart = new Date(first);
    gridStart.setDate(first.getDate() - first.getDay());
    return Array.from({ length: WEEKS * 7 }, (_, i) => {
      const d = new Date(gridStart);
      d.setDate(gridStart.getDate() + i);
      return d;
    });
  }, [month]);

  const weekdays = useMemo(() => {
    // Derive the initials from the locale rather than hard-coding "Su Mo …",
    // so the French build reads "di lu ma …".
    const sunday = new Date(2024, 0, 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(sunday);
      d.setDate(sunday.getDate() + i);
      return d.toLocaleDateString(locale, { weekday: 'short' }).replace('.', '').slice(0, 2);
    });
  }, [locale]);

  return (
    <Flyout label="Calendar" isLight={isLight} width={PANEL_WIDTH} onClose={onClose}>
      <div className="win-flyout__header flex items-center justify-between px-4 py-3">
        <span className="text-[14px]">{selected.toLocaleDateString(locale, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        <button
          type="button"
          onClick={() => setExpanded(prev => !prev)}
          aria-label={expanded ? 'Collapse calendar' : 'Expand calendar'}
          aria-expanded={expanded}
          className="win-flyout__icon-btn"
        >
          <svg
            viewBox="0 0 16 16"
            className={`h-3 w-3 transition-transform ${expanded ? '' : 'rotate-180'}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden
          >
            <polyline points="3 6 8 11 13 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {expanded && (
        <div className="px-3 pb-4">
          <div className="flex items-center justify-between px-1 py-2">
            <span className="text-[14px] font-semibold">{month.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMonth(m => addMonths(m, -1))}
                aria-label="Previous month"
                className="win-flyout__icon-btn"
              >
                <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="currentColor" aria-hidden>
                  <polygon points="8,4 14,12 2,12" />
                </svg>
              </button>
              <button type="button" onClick={() => setMonth(m => addMonths(m, 1))} aria-label="Next month" className="win-flyout__icon-btn">
                <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="currentColor" aria-hidden>
                  <polygon points="2,4 14,4 8,12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 py-1">
            {weekdays.map(w => (
              <span key={w} className="text-center text-[13px] font-semibold capitalize">
                {w}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1">
            {days.map(day => {
              const outside = day.getMonth() !== month.getMonth();
              const isSelected = isSameDay(day, selected);
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => setSelected(day)}
                  aria-current={isSameDay(day, today) ? 'date' : undefined}
                  className={`win-calendar__day ${outside ? 'is-outside' : ''} ${isSelected ? 'is-selected' : ''}`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </Flyout>
  );
}

export default CalendarFlyout;
