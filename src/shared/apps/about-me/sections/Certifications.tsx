import { certifications, pick } from '../../config/content';
import { Ico } from '../../_shared/icons';
import { L } from '../../_shared/l10n';
import { SectionHead } from './SectionHead';

export function Certifications() {
  const items = certifications.slice(0, 2);
  return (
    <section className="mt-12">
      <SectionHead title={L('Certifications', 'Certifications')} action={L('View all', 'Tout voir')} />
      <div className="grid grid-cols-1 gap-4 @2xl/content:grid-cols-2">
        {items.map((c: any, i: number) => (
          <div key={c.id || i} className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-neutral-900 text-[13px] font-bold text-white">
              {c.badge}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold text-gray-900">{pick(c.title)}</div>
              <p className="mt-0.5 line-clamp-2 text-[12.5px] text-gray-500">{pick(c.description)}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-green-50 px-2 py-1 text-[11px] font-semibold text-green-600">
              <Ico name="check" className="h-3 w-3" sw={2.5} /> {L('Verified', 'Vérifié')}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
