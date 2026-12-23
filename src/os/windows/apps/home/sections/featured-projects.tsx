import { projects } from '@/os/windows/config/content';
import { pick, t } from '@/os/windows/config/i18n';
import { Card, CardHeader, Chip } from '../ui';

interface FeaturedProjectsProps {
  onViewAll: () => void;
  onOpenProject: (id: string) => void;
}

/** The two most recent projects, as image-topped cards. */
export function FeaturedProjects({ onViewAll, onOpenProject }: FeaturedProjectsProps) {
  const featured = (projects as any[]).slice(0, 2);

  return (
    <Card>
      <CardHeader title={t('home.featured')} onViewAll={onViewAll} />

      <div className="grid grid-cols-1 gap-3 @lg/home:grid-cols-2">
        {featured.map(project => (
          <button
            key={project.id}
            type="button"
            onClick={() => onOpenProject(project.id)}
            className="flex flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white/60 text-left transition-colors hover:bg-white dark:border-white/10 dark:bg-white/[0.05] dark:hover:bg-white/[0.09]"
          >
            <img src={project.overviewImage} alt="" aria-hidden loading="lazy" decoding="async" className="h-[112px] w-full object-cover" />
            <div className="flex flex-col gap-2 p-3">
              <p className="text-[13px] font-semibold text-slate-900 dark:text-white">{project.projectName}</p>
              <p className="line-clamp-2 text-[12px] text-slate-600 dark:text-slate-400">{pick(project.summary)}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.skills.slice(0, 3).map((skill: string) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}

export default FeaturedProjects;
