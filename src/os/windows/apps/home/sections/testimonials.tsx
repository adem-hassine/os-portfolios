import { testimonials } from '@/os/windows/config/content';
import { pick, t } from '@/os/windows/config/i18n';
import { Card, CardHeader } from '../ui';

interface TestimonialsProps {
  onViewAll: () => void;
}

const STARS = 5;

/** Two client quotes with a five-star rating, the quote, and the attribution. */
export function Testimonials({ onViewAll }: TestimonialsProps) {
  const items = (testimonials as any[]).slice(0, 2);

  return (
    <Card>
      <CardHeader title={t('home.clientsTitle')} onViewAll={onViewAll} />

      <div className="grid grid-cols-1 gap-3 @lg/home:grid-cols-2">
        {items.map(item => (
          <figure
            key={item.id}
            className="flex flex-col gap-3 rounded-xl border border-black/[0.06] bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.05]"
          >
            <div className="flex gap-0.5 text-[#f0a020]" aria-label={`${STARS} / ${STARS}`}>
              {Array.from({ length: STARS }, (_, i) => (
                <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" strokeLinejoin="round" />
                </svg>
              ))}
            </div>

            <blockquote className="line-clamp-3 text-[12.5px] text-slate-700 dark:text-slate-300">
              &ldquo;{pick(item.testimonial)}&rdquo;
            </blockquote>

            <figcaption className="mt-auto flex items-center gap-2.5">
              <img
                src={`/${item.image}`}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                className="h-9 w-9 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-slate-900 dark:text-white">{pick(item.name)}</p>
                <p className="truncate text-[12px] text-slate-600 dark:text-slate-400">
                  {pick(item.title)} {item.company ? `at ${pick(item.company)}` : ''}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Card>
  );
}

export default Testimonials;
