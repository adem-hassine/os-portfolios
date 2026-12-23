import { projects } from '@/os/windows/config/content';
import { t } from '@/os/windows/config/i18n';
import { useWindowsStore } from '@/os/windows/store';
import { useCallback, useMemo } from 'react';
import { Certifications } from './sections/certifications';
import { Contact } from './sections/contact';
import { CurrentWork } from './sections/current-work';
import { Faq } from './sections/faq';
import { FeaturedProjects } from './sections/featured-projects';
import { Hero } from './sections/hero';
import { NowPlaying } from './sections/now-playing';
import { Projects } from './sections/projects';
import { ServicesGrid } from './sections/services-grid';
import { Testimonials } from './sections/testimonials';
import { WeatherCard } from './sections/weather-card';

/**
 * The Home window: a sidebar-driven landing page. "Home" renders the full
 * landing content; the other sections hand off to the app window that already
 * owns them, which keeps a single source of truth for that content.
 */
export function HomeApp() {
  const openApp = useWindowsStore(s => s.openApp);
  // The section lives in the store so the Project Details window's sidebar can
  // steer this window rather than keeping a second copy that can disagree.
  const active = useWindowsStore(s => s.homeSection);
  const setActive = useWindowsStore(s => s.setHomeSection);

  /** "View my work" and the Featured card jump to the in-window section. */
  const goToProjects = useCallback(() => setActive('projects'), [setActive]);

  /** A single project opens its case study in its own window. */
  const openProject = useCallback(
    (projectId: string) => {
      const project = (projects as { id: string; projectName: string }[]).find(p => p.id === projectId);
      openApp('project-details', { params: { projectId }, title: project?.projectName });
    },
    [openApp],
  );

  const content = useMemo(
    () => (
      <div className="@container/home mx-auto flex w-full max-w-[860px] flex-col gap-5 px-5 py-5">
        <div className="grid grid-cols-1 gap-4 @2xl/home:grid-cols-[minmax(0,1fr)_260px]">
          <div className="flex flex-col gap-5">
            <Hero onViewWork={goToProjects} />
            <FeaturedProjects onViewAll={goToProjects} onOpenProject={openProject} />
          </div>

          <div className="flex flex-col gap-4">
            <NowPlaying />
            <CurrentWork />
            <WeatherCard />
          </div>
        </div>

        <ServicesGrid />
        <Certifications onViewAll={() => openApp('about-me')} />
        <Testimonials onViewAll={() => openApp('about-me')} />
        <Faq />
      </div>
    ),
    [goToProjects, openApp, openProject],
  );

  // Content only: the window frame supplies the sidebar, header and glass.
  return (
    <>
      {active === 'home' && content}
      {active === 'projects' && <Projects onOpenProject={openProject} />}
      {active === 'contact' && <Contact />}
      {active !== 'home' && active !== 'projects' && active !== 'contact' && (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-8 text-center">
          <p className="text-[15px] font-semibold">{t('home.soon')}</p>
          <p className="max-w-[360px] text-[13px] text-slate-600 dark:text-slate-300">{t('home.soonBody')}</p>
        </div>
      )}
    </>
  );
}

export const displayHome = () => <HomeApp />;

export default HomeApp;
