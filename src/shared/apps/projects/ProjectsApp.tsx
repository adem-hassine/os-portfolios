import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '../config/content';
import { useStore } from '@/stores';
import { AppShell } from '../_shared/AppShell';
import { L } from '../_shared/l10n';
import { ProjectCard } from './ProjectCard';
import { ProjectFilters } from './ProjectFilters';
import { CaseStudyView } from './case-study/CaseStudyView';

const APP_ID = 'projects';

// Sidebar items rooted in About-Me — clicking them from the Projects window
// asks the app-nav store to open About-Me instead of just changing local tabs.
const ABOUT_ME_SECTIONS = new Set(['hero', 'services', 'faq']);

export function ProjectsApp() {
  const dark = useStore(s => s.dark);
  const openIntent = useStore(s => s.openIntent);
  const clearOpenIntent = useStore(s => s.clearOpenIntent);
  const requestOpenApp = useStore(s => s.requestOpenApp);

  const [activeFilter, setActiveFilter] = useState('all');
  const [sidebarActive, setSidebarActive] = useState('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Consume a pending "open Projects with this project" request from another app.
  useEffect(() => {
    if (!openIntent || openIntent.appId !== APP_ID) return;
    const pid = openIntent.args?.projectId as string | undefined;
    if (pid) {
      setSelectedProjectId(pid);
      scrollRef.current?.scrollTo({ top: 0 });
    }
    clearOpenIntent();
  }, [openIntent, clearOpenIntent]);

  const filteredProjects = useMemo(
    () => (activeFilter === 'all' ? projects : projects.filter(p => p.type === activeFilter)),
    [activeFilter],
  );

  const selectedProject = useMemo(
    () => (selectedProjectId ? projects.find(p => p.id === selectedProjectId) ?? null : null),
    [selectedProjectId],
  );

  const goTo = useCallback(
    (id: string) => {
      if (ABOUT_ME_SECTIONS.has(id)) {
        requestOpenApp('about-me');
        return;
      }
      setSidebarActive(id);
    },
    [requestOpenApp],
  );

  const openCaseStudy = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    scrollRef.current?.scrollTo({ top: 0 });
  }, []);

  const closeCaseStudy = useCallback(() => {
    setSelectedProjectId(null);
    scrollRef.current?.scrollTo({ top: 0 });
  }, []);

  return (
    <AppShell
      appId={APP_ID}
      active={sidebarActive}
      onNavigate={goTo}
      dark={dark}
      scrollRef={scrollRef}
      scrollClassName="windowMainScreen"
    >
      <div className="mx-auto max-w-5xl px-5 py-6 @md/content:px-8">
        {selectedProject ? (
          <CaseStudyView project={selectedProject} dark={dark} onBack={closeCaseStudy} />
        ) : (
          <ProjectsList
            dark={dark}
            activeFilter={activeFilter}
            onFilter={setActiveFilter}
            projects={filteredProjects}
            onOpen={openCaseStudy}
          />
        )}
      </div>
    </AppShell>
  );
}

interface ProjectsListProps {
  dark: boolean;
  activeFilter: string;
  onFilter: (id: string) => void;
  projects: any[];
  onOpen: (id: string) => void;
}

function ProjectsList({ dark, activeFilter, onFilter, projects, onOpen }: ProjectsListProps) {
  return (
    <>
      <div className="flex items-start justify-between mb-2">
        <div>
          <h1 className={`text-3xl font-extrabold tracking-tight ${dark ? 'text-gray-100' : 'text-gray-900'}`}>
            {L('My Work', 'Mon travail')}
          </h1>
          <p className={`mt-1.5 text-[14px] ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            {L(
              'Handpicked projects showcasing my full-stack expertise',
              'Projets sélectionnés illustrant mon expertise full-stack',
            )}
          </p>
        </div>
        <button
          type="button"
          className="text-[13px] font-semibold text-orange-500 hover:text-orange-600 transition-colors whitespace-nowrap"
        >
          {L('View stats', 'Voir stats')}
        </button>
      </div>

      <ProjectFilters active={activeFilter} dark={dark} onSelect={onFilter} />

      <div className="mt-8 grid grid-cols-1 gap-6 @xl/content:grid-cols-2 pb-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.id || i} project={p} dark={dark} onOpen={() => onOpen(p.id)} />
        ))}
      </div>

      {projects.length === 0 && (
        <div className={`mt-12 text-center text-[14px] ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
          {L('No projects in this category yet.', 'Aucun projet dans cette catégorie.')}
        </div>
      )}
    </>
  );
}

export default ProjectsApp;
