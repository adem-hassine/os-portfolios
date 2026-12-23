import { HOME_ICONS, HOME_WEATHER, type ForecastIcon } from '@/os/windows/config/home';
import { t } from '@/os/windows/config/i18n';
import profile from '@/os/windows/config/profile';
import { Card } from '../ui';

/** Small glyphs for the four-day strip — one per condition in the config. */
function ForecastGlyph({ icon }: { icon: ForecastIcon }) {
  const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true } as const;
  if (icon === 'sun') {
    return (
      <svg {...common} className="h-5 w-5">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'rain') {
    return (
      <svg {...common} className="h-5 w-5">
        <path d="M7 15a4 4 0 010-8 5 5 0 019.6-1A3.5 3.5 0 1117 15H7z" strokeLinejoin="round" />
        <path d="M9 18l-1 2M13 18l-1 2M17 18l-1 2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common} className="h-5 w-5">
      <path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A3.5 3.5 0 1117 18H7z" strokeLinejoin="round" />
    </svg>
  );
}

/** The location card: today's reading over a four-day forecast strip. */
export function WeatherCard() {
  return (
    <Card className="flex flex-col gap-3">
      <p className="text-[14px] font-medium text-slate-900 dark:text-white">{profile.location}</p>

      <div className="flex items-center gap-4">
        <img src={HOME_ICONS.sun} alt="" aria-hidden className="h-14 w-14 shrink-0 object-contain" />
        <div>
          <p className="text-[28px] font-semibold leading-none text-slate-900 dark:text-white">{HOME_WEATHER.temperature} &deg;C</p>
          <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-300">{t(HOME_WEATHER.conditionKey)}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1 border-t border-black/[0.06] pt-3 dark:border-white/10">
        {HOME_WEATHER.forecast.map(day => (
          <div key={day.day} className="flex flex-col items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <span className="text-[11px] font-medium">{t(`home.day.${day.day}`)}</span>
            <ForecastGlyph icon={day.icon} />
            <span className="text-[12px]">{day.high}&deg;</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default WeatherCard;
