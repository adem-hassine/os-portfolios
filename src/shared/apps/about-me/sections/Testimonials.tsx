import { testimonials, pick } from '../../config/content';
import { Stars } from '../../_shared/icons';
import { L } from '../../_shared/l10n';
import { SectionHead } from './SectionHead';

const initials = (name: string): string =>
  String(name || '')
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export function Testimonials() {
  const items = testimonials.slice(0, 3);
  return (
    <section className="mt-12">
      <SectionHead title={L('What Clients Say', 'Avis des clients')} action={L('View all', 'Tout voir')} />
      <div className="grid grid-cols-1 gap-4 @md/content:grid-cols-2 @2xl/content:grid-cols-3">
        {items.map((tm: any, i: number) => {
          const name = pick(tm.name);
          const company = tm.company ? pick(tm.company) : '';
          return (
            <div key={tm.id || i} className="flex flex-col rounded-xl border border-gray-200 bg-white p-4">
              <Stars className="h-3.5 w-3.5" />
              <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-gray-600">“{pick(tm.testimonial)}”</p>
              <div className="mt-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-[11px] font-bold text-orange-600">
                  {initials(name)}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[12.5px] font-bold text-gray-900">{name}</div>
                  <div className="truncate text-[11.5px] text-gray-500">
                    {pick(tm.title)}{company ? `, ${company}` : ''}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Testimonials;
