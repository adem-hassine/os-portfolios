import { useEffect, useRef } from 'react';
import Certificate from './components/certificate/Certificate';
import FAQ from './components/faq/faq';
import Hero from './components/hero/hero';
import { HomeProjects } from './components/projects/projects';
import Services from './components/services/services';
import Testimonials from './components/testimonials/testimonials';

export function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element && containerRef.current) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
    }
  };

  useEffect(() => {
    window.homeScrollToSection = scrollToSection;

    return () => {
      delete window.homeScrollToSection;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-white dark:bg-neutral-900 text-gray-900 dark:text-neutral-100 h-full overflow-y-auto px-3 sm:px-4 md:px-10 py-3 md:py-5"
    >
      <Hero />
      <HomeProjects />
      <Services />
      <Certificate />
      <Testimonials />
      <FAQ />
    </div>
  );
}
