import { pick } from '../config/i18n';
import { Ico } from '../_shared/icons';
import { L, techChips } from '../_shared/l10n';
import { resolveHeroColor, resolveIcon } from './data';

interface ProjectCardProps {
  project: any;
  dark: boolean;
  onOpen: () => void;
}

export function ProjectCard({ project, dark, onOpen }: ProjectCardProps) {
  const iconName = resolveIcon(project.projectColor);
  const iconBg = resolveHeroColor(project.projectColor);
  const chips = techChips(project.skills);

  const cardCls = dark
    ? 'bg-[#1f2937] border border-white/10'
    : 'bg-white border border-gray-200';
  const titleCls = dark ? 'text-gray-100' : 'text-gray-900';
  const summaryCls = dark ? 'text-gray-400' : 'text-gray-500';
  const chipCls = dark ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600';

  return (
    <div
      className={`group rounded-2xl overflow-hidden transition-shadow hover:shadow-lg cursor-pointer ${cardCls}`}
      onClick={onOpen}
    >
      {project.overviewImage && (
        <div className="h-44 w-full overflow-hidden">
          <img
            src={project.overviewImage}
            alt={project.projectName}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: iconBg }}
          >
            <Ico name={iconName} className="h-5 w-5" />
          </div>
          <h3 className={`text-[16px] font-bold ${titleCls}`}>{project.projectName}</h3>
        </div>

        <p className={`mt-3 text-[13px] leading-relaxed line-clamp-2 ${summaryCls}`}>
          {pick(project.summary)}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {chips.slice(0, 3).map((s, j) => (
            <span key={j} className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${chipCls}`}>
              {s}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-orange-500 hover:text-orange-600 transition-colors">
            {L('View Case Study', "Voir l'étude")}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full text-orange-500 hover:bg-orange-500/10 transition-colors">
            <Ico name="arrow" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
