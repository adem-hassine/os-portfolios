import { projects, pick } from '../../config/content';
import { Ico } from '../../_shared/icons';
import { L, techChips } from '../../_shared/l10n';
import { boxAccent } from '../data';
import { Chip } from './Chip';
import { SectionHead } from './SectionHead';

interface FeaturedProjectsProps {
  onOpenProjects: () => void;
  onOpenProject: (id: string) => void;
}

export function FeaturedProjects({ onOpenProjects, onOpenProject }: FeaturedProjectsProps) {
  const featured = projects.slice(0, 2);
  return (
    <section className="mt-10">
      <SectionHead
        title={L('Featured Projects', 'Projets en vedette')}
        action={L('View all projects', 'Voir tous les projets')}
        onAction={onOpenProjects}
      />
      <div className="grid grid-cols-1 gap-4 @xl/content:grid-cols-2">
        {featured.map((p: any, i: number) => (
          <button
            key={p.id || i}
            type="button"
            onClick={() => onOpenProject(p.id)}
            className="flex text-left overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
          >
            {p.overviewImage && (
              <div className="hidden w-2/5 shrink-0 @md/content:block">
                <img src={p.overviewImage} alt={p.projectName} className="h-full w-full object-cover" />
              </div>
            )}
            <div className="flex-1 p-4">
              <div className={`mb-2 flex h-9 w-9 items-center justify-center rounded-lg ${boxAccent(i)}`}>
                <Ico name="briefcase" className="h-[18px] w-[18px]" />
              </div>
              <div className="text-[15px] font-bold text-gray-900">{p.projectName}</div>
              <p className="mt-1 line-clamp-2 text-[12.5px] text-gray-500">{pick(p.summary)}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {techChips(p.skills).slice(0, 3).map((s, j) => (
                  <Chip key={j}>{s}</Chip>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProjects;
