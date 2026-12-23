import { useCallback, useMemo, useRef, useState } from 'react';
import { useStore } from '@/stores';
import { AppShell } from '../_shared/AppShell';
import { SIDEBAR_NAV } from '../window-sidebar';
import { Banner } from './sections/Banner';
import { Hero } from './sections/Hero';
import { FeaturedProjects } from './sections/FeaturedProjects';
import { ToolsServices } from './sections/ToolsServices';
import { Certifications } from './sections/Certifications';
import { Testimonials } from './sections/Testimonials';
import { Faq } from './sections/Faq';
import { useSectionScroll } from './use-section-scroll';

const APP_ID = 'about-me';

export function AboutMe() {
  const [active, setActive] = useState('hero');
  const scrollRef = useRef<HTMLDivElement>(null);
  const requestOpenApp = useStore(s => s.requestOpenApp);

  const openProjects = useCallback(() => requestOpenApp('projects'), [requestOpenApp]);
  const openProject = useCallback(
    (projectId: string) => requestOpenApp('projects', { projectId }),
    [requestOpenApp],
  );

  const goTo = useCallback(
    (id: string) => {
      // Sidebar "Portfolio" opens the Projects window; other items scroll
      // to their in-page section.
      if (id === 'projects') {
        openProjects();
        return;
      }
      const root = scrollRef.current;
      const el = root?.querySelector<HTMLElement>(`#section-${id}`);
      if (root && el) root.scrollTo({ top: el.offsetTop - 12, behavior: 'smooth' });
      setActive(id);
    },
    [openProjects],
  );

  const sectionIds = useMemo(() => SIDEBAR_NAV.map(n => n.id), []);
  useSectionScroll({ scrollRef, sectionIds, onChange: setActive });

  return (
    <AppShell appId={APP_ID} active={active} onNavigate={goTo} scrollRef={scrollRef}>
      <div className="mx-auto max-w-4xl px-4 py-5 @md/content:px-6">
        <div id="section-hero">
          <Banner />
          <Hero onOpenProjects={openProjects} />
        </div>
        <div id="section-projects">
          <FeaturedProjects onOpenProjects={openProjects} onOpenProject={openProject} />
        </div>
        <div id="section-services">
          <ToolsServices />
        </div>
        <Certifications />
        <Testimonials />
        <div id="section-faq">
          <Faq />
        </div>
      </div>
    </AppShell>
  );
}

export default AboutMe;
