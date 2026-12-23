import { pick } from '../../config/i18n';
import { Ico } from '../../_shared/icons';
import { L } from '../../_shared/l10n';
import { SectionHeading } from './SectionHeading';

interface SolutionsSectionProps {
  solutions: any[];
  heroBg: string;
  dark: boolean;
}

export function SolutionsSection({ solutions, heroBg, dark }: SolutionsSectionProps) {
  if (solutions.length === 0) return null;

  const cardCls = dark ? 'bg-[#1f2937] border border-white/10' : 'bg-white border border-gray-200';
  const titleCls = dark ? 'text-gray-100' : 'text-gray-900';
  const bodyCls = dark ? 'text-gray-400' : 'text-gray-500';

  return (
    <section className="mt-10">
      <SectionHeading title={L('Solution & Architecture', 'Solution & Architecture')} dark={dark} />
      <div className="mt-5 grid grid-cols-1 gap-4 @md/content:grid-cols-2 @xl/content:grid-cols-3">
        {solutions.map((sol, i) => (
          <div key={i} className={`rounded-xl p-5 ${cardCls}`}>
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white mb-4"
              style={{ backgroundColor: heroBg }}
            >
              <Ico name={sol.icon || 'code'} className="h-5 w-5" />
            </div>
            <h4 className={`text-[14px] font-bold ${titleCls}`}>{pick(sol.title)}</h4>
            <p className={`mt-2 text-[12.5px] leading-relaxed ${bodyCls}`}>{pick(sol.description)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SolutionsSection;
