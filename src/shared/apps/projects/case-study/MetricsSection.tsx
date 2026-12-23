import { pick } from '../../config/i18n';
import { L } from '../../_shared/l10n';
import { SectionHeading } from './SectionHeading';

interface MetricsSectionProps {
  metrics: any[];
  dark: boolean;
}

export function MetricsSection({ metrics, dark }: MetricsSectionProps) {
  if (metrics.length === 0) return null;

  const cardCls = dark
    ? 'bg-[#1f2937] border border-white/10'
    : 'bg-orange-50 border border-orange-100';
  const valueCls = dark ? 'text-orange-400' : 'text-orange-600';
  const labelCls = dark ? 'text-gray-400' : 'text-gray-600';

  return (
    <section className="mt-10">
      <SectionHeading title={L('Key Metrics', 'Métriques clés')} dark={dark} />
      <div className="mt-5 grid grid-cols-1 gap-4 @md/content:grid-cols-3">
        {metrics.map((m, i) => (
          <div key={i} className={`rounded-xl p-5 text-center ${cardCls}`}>
            <div className={`text-3xl font-extrabold ${valueCls}`}>{m.value}</div>
            <div className={`mt-1 text-[11px] font-bold uppercase tracking-wider ${labelCls}`}>
              {pick(m.label)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MetricsSection;
