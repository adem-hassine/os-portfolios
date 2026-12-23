import { useStore } from '@/stores';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface CalendarPopoverProps {
  isOpen: boolean;
  onClose: () => void;
}

const sameDay = (left: Date, right: Date) =>
  left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth() && left.getDate() === right.getDate();

const getCalendarStart = (month: Date) => {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  return new Date(firstDay.getFullYear(), firstDay.getMonth(), 1 - mondayOffset);
};

export function CalendarPopover({ isOpen, onClose }: CalendarPopoverProps) {
  const { t, i18n } = useTranslation('apps');
  const isDark = useStore(state => state.dark);
  const panelRef = useRef<HTMLDivElement>(null);
  const today = useMemo(() => new Date(), []);
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(today);
  const locale = i18n.language === 'fr' ? 'fr-FR' : 'en-US';

  const weekdays = useMemo(() => {
    const monday = new Date(2024, 0, 1);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return new Intl.DateTimeFormat(locale, { weekday: 'narrow' }).format(date);
    });
  }, [locale]);

  const days = useMemo(() => {
    const start = getCalendarStart(visibleMonth);
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [visibleMonth]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const showToday = () => {
    const now = new Date();
    setSelectedDate(now);
    setVisibleMonth(new Date(now.getFullYear(), now.getMonth(), 1));
  };

  const palette = isDark
    ? {
        background: 'rgba(28, 30, 38, 0.9)',
        border: 'rgba(255, 255, 255, 0.1)',
        text: '#f5f5f7',
        muted: '#9ca3af',
        button: 'rgba(255, 255, 255, 0.08)',
        buttonText: '#f5f5f7',
        hover: 'rgba(255, 255, 255, 0.1)',
        selected: 'rgba(10, 132, 255, 0.2)',
        selectedText: '#f5f5f7',
        shadow: '0 20px 60px rgba(0, 0, 0, 0.45)',
      }
    : {
        background: 'rgba(250, 250, 252, 0.96)',
        border: 'rgba(0, 0, 0, 0.08)',
        text: '#202124',
        muted: '#707078',
        button: '#e9e9ee',
        buttonText: '#0066cc',
        hover: '#e5e5ea',
        selected: '#007aff',
        selectedText: '#ffffff',
        shadow: '0 18px 50px rgba(0, 0, 0, 0.2), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
      };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-2 pt-8 sm:p-4 sm:pt-10" onMouseDown={onClose}>
      <div
        ref={panelRef}
        className="w-full max-w-[360px] overflow-hidden rounded-[22px]"
        style={{
          background: palette.background,
          border: `1px solid ${palette.border}`,
          color: palette.text,
          boxShadow: palette.shadow,
          backdropFilter: 'blur(32px) saturate(200%)',
          WebkitBackdropFilter: 'blur(32px) saturate(200%)',
        }}
        onMouseDown={event => event.stopPropagation()}
        role="dialog"
        aria-label={t('ui.calendar.title')}
      >
        <div className="flex items-center justify-between px-5 pb-3 pt-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: palette.muted }}>
              {t('ui.calendar.title')}
            </p>
            <h2 className="mt-0.5 text-xl font-semibold capitalize tracking-tight">
              {new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(visibleMonth)}
            </h2>
          </div>
          <button
            type="button"
            onClick={showToday}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
            style={{ background: palette.button, color: palette.buttonText }}
          >
            {t('ui.calendar.today')}
          </button>
        </div>

        <div className="flex items-center gap-1 px-5 pb-3">
          <button
            type="button"
            onClick={() => setVisibleMonth(current => new Date(current.getFullYear(), current.getMonth() - 1, 1))}
            className="grid h-7 w-7 place-items-center rounded-full text-lg transition-colors"
            style={{ background: palette.button, color: palette.buttonText }}
            aria-label={t('ui.calendar.previousMonth')}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setVisibleMonth(current => new Date(current.getFullYear(), current.getMonth() + 1, 1))}
            className="grid h-7 w-7 place-items-center rounded-full text-lg transition-colors"
            style={{ background: palette.button, color: palette.buttonText }}
            aria-label={t('ui.calendar.nextMonth')}
          >
            ›
          </button>
        </div>

        <div className="px-4 pb-5">
          <div className="grid grid-cols-7 pb-1">
            {weekdays.map((weekday, index) => (
              <div key={`${weekday}-${index}`} className="py-1 text-center text-[10px] font-semibold" style={{ color: palette.muted }}>
                {weekday}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-1">
            {days.map(date => {
              const inMonth = date.getMonth() === visibleMonth.getMonth();
              const isToday = sameDay(date, today);
              const isSelected = sameDay(date, selectedDate);
              return (
                <button
                  type="button"
                  key={date.toISOString()}
                  onClick={() => setSelectedDate(date)}
                  className="mx-auto grid h-9 w-9 place-items-center rounded-full text-sm transition-colors"
                  style={{
                    color: isToday ? '#ffffff' : isSelected ? palette.selectedText : inMonth ? palette.text : palette.muted,
                    opacity: inMonth ? 1 : 0.45,
                    background: isToday ? '#ff3b30' : isSelected ? palette.selected : 'transparent',
                    fontWeight: isToday || isSelected ? 600 : 400,
                  }}
                  aria-label={new Intl.DateTimeFormat(locale, { dateStyle: 'full' }).format(date)}
                  aria-pressed={isSelected}
                  onMouseEnter={event => {
                    if (!isToday && !isSelected) event.currentTarget.style.background = palette.hover;
                  }}
                  onMouseLeave={event => {
                    if (!isToday && !isSelected) event.currentTarget.style.background = 'transparent';
                  }}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
