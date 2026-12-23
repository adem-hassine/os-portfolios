import { t } from '@/os/windows/config/i18n';
import { TASKBAR_ICONS } from '@/os/windows/config/taskbar';

/**
 * The taskbar's left-hand weather widget. Static by design: the portfolio has
 * no weather backend and asking a visitor for their location just to fill a
 * decorative chip isn't worth it, so it shows the mock's reading.
 */
export function Weather() {
  return (
    // Hidden on narrow viewports: below ~640px it crowds the centre cluster,
    // which is exactly what Windows does with the widgets button.
    <div className="win-taskbar__hit hidden items-center gap-2 rounded px-3 py-1 sm:flex" aria-label={t('taskbar.weather')}>
      <img src={TASKBAR_ICONS.weather} alt="" aria-hidden className="h-6 w-auto object-contain" />
      <div className="flex flex-col leading-tight">
        <span className="whitespace-nowrap text-[12px] font-semibold">8&deg;C</span>
        <span className="whitespace-nowrap text-[12px]">{t('taskbar.partlySunny')}</span>
      </div>
    </div>
  );
}

export default Weather;
