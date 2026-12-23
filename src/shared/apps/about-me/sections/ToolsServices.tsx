import { services } from '../../config/content';
import { Ico } from '../../_shared/icons';
import { L, techChips } from '../../_shared/l10n';
import { boxAccent, SERVICE_ICONS } from '../data';
import { Chip } from './Chip';

export function ToolsServices() {
  const items = services.slice(0, 6);
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-bold text-gray-900">{L('Tools & Services', 'Outils & Services')}</h2>
      <div className="grid grid-cols-1 gap-4 @md/content:grid-cols-2 @2xl/content:grid-cols-3">
        {items.map((s: any, i: number) => {
          const chips = techChips(s.technologies);
          return (
            <div key={i} className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="mb-3 flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${boxAccent(i)}`}>
                  <Ico name={SERVICE_ICONS[i % SERVICE_ICONS.length]} className="h-[18px] w-[18px]" />
                </div>
                <div className="text-[14px] font-bold text-gray-900">{s.title}</div>
              </div>
              <p className="mb-3 line-clamp-2 text-[12.5px] text-gray-500">{chips.slice(0, 4).join(', ')}</p>
              <div className="flex flex-wrap gap-1.5">
                {chips.slice(0, 3).map((c, j) => (
                  <Chip key={j}>{c}</Chip>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ToolsServices;
