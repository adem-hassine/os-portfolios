import { projects } from '@/os/windows/config/content';
import { pick, t } from '@/os/windows/config/i18n';
import { useState } from 'react';
import { Chip } from '../home/ui';
import { SolutionIcon } from './solution-icon';

interface ProjectDetailsProps {
  projectId?: string;
}

/** Panel shared by the overview, challenge, solution and metric blocks. */
function Panel({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-2xl border border-black/[0.06] bg-white/55 dark:border-white/[0.08] dark:bg-white/[0.04] ${className}`}>
      {children}
    </div>
  );
}

/**
 * A project case study, opened in its own window from the Projects grid.
 *
 * It keeps the Home window's sidebar so the shell reads as one app, but the
 * sidebar steers the Home window rather than this one — a detail view has no
 * sections of its own to navigate to.
 */
export function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const project = (projects as any[]).find(p => p.id === projectId) ?? (projects as any[])[0];
  const caseStudy = project?.caseStudy;
  const [activeShot, setActiveShot] = useState(0);

  if (!project) return null;

  const gallery: string[] = project.gallery?.length ? project.gallery : [project.overviewImage];
  const facts = [
    caseStudy?.role && `${t('details.role')}: ${caseStudy.role}`,
    caseStudy?.timeline && `${t('details.timeline')}: ${caseStudy.timeline}`,
    caseStudy?.status && `${t('details.status')}: ${caseStudy.status}`,
  ].filter(Boolean) as string[];

  // Content only: the window frame supplies the sidebar, header and glass.
  return (
    <div className="@container/details">
      <div className="flex flex-col gap-5 p-5">
        {/* Banner: the project's own artwork behind the title and key facts. */}
        <header
          className="relative overflow-hidden rounded-2xl bg-slate-900 bg-cover bg-center px-6 py-7"
          style={{ backgroundImage: `url(${project.overviewImage})` }}
        >
          {/* Scrim: the artwork is arbitrary, so the text needs its own contrast. */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" aria-hidden />

          <div className="relative flex flex-col gap-3">
            <h1 className="text-[30px] font-bold leading-tight text-white">{project.projectName}</h1>
            {caseStudy?.subtitle && <p className="max-w-[520px] text-[15px] text-white/85">{pick(caseStudy.subtitle)}</p>}

            {facts.length > 0 && (
              <ul className="mt-1 flex flex-wrap gap-3">
                {facts.map(fact => (
                  <li key={fact} className="rounded-full bg-white/15 px-4 py-1.5 text-[12.5px] text-white backdrop-blur-sm">
                    {fact}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 @3xl/details:grid-cols-2">
          {/* Gallery: one large shot with the rest as selectable thumbnails. */}
          <div className="flex flex-col gap-3">
            <img
              src={gallery[activeShot]}
              alt={project.projectName}
              decoding="async"
              className="aspect-[16/11] w-full rounded-2xl object-cover"
            />

            {gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {gallery.map((shot, i) => (
                  <button
                    key={shot}
                    type="button"
                    onClick={() => setActiveShot(i)}
                    aria-label={`${project.projectName} ${i + 1}`}
                    aria-current={i === activeShot}
                    className={`overflow-hidden rounded-xl transition-opacity ${i === activeShot ? 'ring-2 ring-[#0079ff]' : 'opacity-70 hover:opacity-100'}`}
                  >
                    <img src={shot} alt="" aria-hidden loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <Panel className="flex flex-col gap-3 p-5">
            <h2 className="text-[17px] font-semibold">{t('details.overview')}</h2>

            {caseStudy?.overview && (
              <p className="text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">{pick(caseStudy.overview)}</p>
            )}

            {caseStudy?.achievements && (
              <>
                <p className="text-[13px] text-slate-700 dark:text-slate-300">{t('details.achievements')}</p>
                <ul className="flex flex-col gap-1">
                  {(pick(caseStudy.achievements) as string[]).map(item => (
                    <li key={item} className="text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                      &bull; {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h3 className="mt-2 text-[17px] font-semibold">{t('details.techStack')}</h3>
            <div className="flex flex-wrap gap-2">
              {project.skills.map((skill: string) => (
                <Chip key={skill}>{skill}</Chip>
              ))}
            </div>
          </Panel>
        </div>

        {caseStudy?.challenge && (
          <Panel className="flex flex-col gap-3 p-5">
            <h2 className="text-[17px] font-semibold">{t('details.challenge')}</h2>
            {(pick(caseStudy.challenge) as string[]).map(paragraph => (
              <p key={paragraph} className="text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                {paragraph}
              </p>
            ))}
          </Panel>
        )}

        {caseStudy?.solutions?.length > 0 && (
          <div className="grid grid-cols-1 gap-5 @xl/details:grid-cols-3">
            {caseStudy.solutions.map((solution: any, i: number) => (
              <Panel key={pick(solution.title)} className="flex flex-col gap-3 p-5">
                <SolutionIcon index={i} />
                <h3 className="text-[16px] font-semibold">{pick(solution.title)}</h3>
                <p className="text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">{pick(solution.description)}</p>
              </Panel>
            ))}
          </div>
        )}

        {caseStudy?.metrics?.length > 0 && (
          <div className="grid grid-cols-1 gap-5 @xl/details:grid-cols-3">
            {caseStudy.metrics.map((metric: any) => (
              <Panel key={metric.value} className="flex flex-col items-center gap-2 p-6 text-center">
                {/* White on the light glass, accent blue on dark — the way
                      round the two mocks show it. */}
                <p className="text-[34px] font-bold leading-none text-white dark:text-[#3d9bff]">{metric.value}</p>
                <p className="text-[12px] uppercase tracking-wide text-slate-600 dark:text-slate-400">{pick(metric.label)}</p>
              </Panel>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export const displayProjectDetails = (params?: Record<string, string>) => <ProjectDetails projectId={params?.projectId} />;

export default ProjectDetails;
