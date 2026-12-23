import { pick } from '../../config/i18n';
import { L, techChips } from '../../_shared/l10n';

interface CaseStudyOverviewProps {
  project: any;
  dark: boolean;
}

export function CaseStudyOverview({ project, dark }: CaseStudyOverviewProps) {
  const cs = project.caseStudy;
  const overview = pick(cs.overview) || '';
  const achievements = (pick(cs.achievements) as string[]) || [];
  const chips = techChips(project.skills);

  const cardCls = dark ? 'bg-[#1f2937] border border-white/10' : 'bg-white border border-gray-200';
  const bodyCls = dark ? 'text-gray-400' : 'text-gray-600';
  const headingCls = dark ? 'text-gray-100' : 'text-gray-900';
  const subHeadCls = dark ? 'text-gray-200' : 'text-gray-800';
  const chipCls = dark ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600';

  return (
    <div className="mt-6 grid grid-cols-1 gap-5 @xl/content:grid-cols-2">
      {project.overviewImage && (
        <div className="rounded-2xl overflow-hidden h-64">
          <img src={project.overviewImage} alt={project.projectName} className="h-full w-full object-cover" />
        </div>
      )}
      <div className={`rounded-2xl p-5 ${cardCls}`}>
        <h3 className={`text-[16px] font-bold mb-3 ${headingCls}`}>
          {L('Project Overview', 'Aperçu du projet')}
        </h3>
        <p className={`text-[13px] leading-relaxed ${bodyCls}`}>{overview}</p>

        {achievements.length > 0 && (
          <>
            <h4 className={`mt-4 text-[13px] font-semibold ${subHeadCls}`}>
              {L('Project Key Skills & Achievements:', 'Compétences clés & Réalisations:')}
            </h4>
            <ul className={`mt-2 space-y-1.5 text-[13px] ${bodyCls}`}>
              {achievements.map((a, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  {a}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-4">
          <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
            {L('Tech Stack', 'Stack technique')}
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {chips.map((s, j) => (
              <span key={j} className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${chipCls}`}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CaseStudyOverview;
