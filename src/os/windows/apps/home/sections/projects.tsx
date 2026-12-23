import { projects } from '@/os/windows/config/content';
import { PROJECT_FILTERS, PROJECTS_HERO } from '@/os/windows/config/home';
import { pick, t } from '@/os/windows/config/i18n';
import { useMemo, useState } from 'react';
import { Chip } from '../ui';

interface ProjectsProps {
  /** Opens the full Projects window on a single project's case study. */
  onOpenProject: (id: string) => void;
}

/**
 * The "My Work" section: an illustrated heading, the category filter bar and
 * the project grid. Filtering is by the `type` field in
 * `shared-config/projects.json`, so it stays in step with the other shells.
 */
export function Projects({ onOpenProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visible = useMemo(() => {
    const filter = PROJECT_FILTERS.find(f => f.id === activeFilter);
    const all = projects as any[];
    if (!filter?.type) return all;
    return all.filter(project => project.type === filter.type);
  }, [activeFilter]);

  return (
    <section className="@container/projects flex flex-col gap-6 px-5 py-6">
      <header className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-3">
          <h1 className="text-[38px] font-bold leading-none text-slate-900 dark:text-white">{t('projects.title')}</h1>
          <p className="max-w-[420px] text-[15px] text-slate-600 dark:text-slate-300">{t('projects.subtitle')}</p>
        </div>

        <img
          src={PROJECTS_HERO}
          alt=""
          aria-hidden
          decoding="async"
          className="hidden h-auto w-[280px] shrink-0 object-contain @2xl/projects:block"
        />
      </header>

      <div className="flex flex-wrap gap-3" role="tablist" aria-label={t('projects.title')}>
        {PROJECT_FILTERS.map(filter => {
          const isActive = filter.id === activeFilter;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.id)}
              // Literal #ffffff rather than `bg-white`: App.css has a global
              // `.dark .bg-white` override that repaints it dark, and these
              // pills stay white in both themes.
              className={
                isActive
                  ? 'rounded-full bg-[#0079ff] px-5 py-2 text-[13px] font-medium text-white'
                  : 'rounded-full bg-[#ffffff] px-5 py-2 text-[13px] font-medium text-[#0079ff] transition-opacity hover:opacity-85'
              }
            >
              {t(filter.labelKey)}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-black/[0.06] bg-white/50 px-5 py-10 text-center text-[13px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
          {t('projects.empty')}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 @xl/projects:grid-cols-2">
          {visible.map(project => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenProject(project.id)}
              className="flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white/55 text-left transition-colors hover:bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
            >
              <img
                src={project.overviewImage}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                className="aspect-[7/5] w-full object-cover"
              />

              <div className="flex flex-col gap-2 p-4">
                <h2 className="text-[15px] font-semibold text-slate-900 dark:text-white">{project.projectName}</h2>
                <p className="line-clamp-2 text-[13px] text-slate-600 dark:text-slate-400">{pick(project.summary)}</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {project.skills.slice(0, 3).map((skill: string) => (
                    <Chip key={skill}>{skill}</Chip>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default Projects;
