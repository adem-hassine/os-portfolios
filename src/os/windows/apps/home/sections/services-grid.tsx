import { services, techChips } from '@/os/windows/config/content';
import { pick, t } from '@/os/windows/config/i18n';
import { Chip, SectionIntro } from '../ui';

/** The six-card "Tools & Services" grid, each card led by its artwork. */
export function ServicesGrid() {
  const items = (services as any[]).slice(0, 6);

  return (
    <section>
      <SectionIntro badge={t('home.toolsBadge')} title={t('home.toolsTitle')} subtitle={t('home.toolsSubtitle')} />

      <div className="grid grid-cols-1 gap-4 @lg/home:grid-cols-2 @3xl/home:grid-cols-3">
        {items.map((service, i) => (
          <div
            key={service.title}
            className="flex flex-col gap-3 rounded-2xl border border-black/[0.06] bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
          >
            {service.cover && (
              <img
                src={service.cover}
                alt=""
                aria-hidden
                loading={i < 3 ? undefined : 'lazy'}
                decoding="async"
                className="mx-auto h-[132px] w-full max-w-[220px] object-contain"
              />
            )}
            <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">{service.title}</h3>
            <p className="text-[12.5px] text-slate-600 dark:text-slate-400">{pick(service.description) ?? service.technologies}</p>
            <div className="mt-auto flex flex-wrap gap-1.5">
              {techChips(service.technologies)
                .slice(0, 3)
                .map((chip: string) => (
                  <Chip key={chip}>{chip}</Chip>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesGrid;
