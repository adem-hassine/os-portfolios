import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import { PROJECTS } from '@/os/macos/data/projects';
import { useEffect, useMemo, useState } from 'react';
import { ProjectCard } from './ProjectCard.tsx';

const getItemsPerView = (width: number) => {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
};

export const ProjectList = ({
  onExtraClick,
  selectedProjectId,
}: {
  onExtraClick?: (projectId?: string) => void;
  selectedProjectId?: string;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState<number>(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleProjects = useMemo(() => {
    if (!selectedProjectId) return PROJECTS;
    return PROJECTS.filter(project => project.id.toLowerCase() !== selectedProjectId);
  }, [selectedProjectId]);

  const itemsPerView = useMemo(() => getItemsPerView(viewportWidth), [viewportWidth]);
  const maxIndex = Math.max(0, visibleProjects.length - itemsPerView);

  useEffect(() => {
    setCurrentIndex(prev => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < maxIndex;

  const slideBasisClass = itemsPerView === 1 ? 'basis-full' : itemsPerView === 2 ? 'basis-1/2' : 'basis-1/3';

  return (
    <div className="relative py-6">
      <div className="overflow-hidden -mx-2 md:-mx-3">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {visibleProjects.map((project, index) => (
            <div key={project.id ?? index} className={`shrink-0 ${slideBasisClass} px-2 md:px-3`}>
              <ProjectCard project={project} onExtraClick={onExtraClick} />
            </div>
          ))}
        </div>
      </div>

      {maxIndex > 0 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={!canGoPrev}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-800 shadow-sm ring-1 ring-gray-200 transition hover:bg-gray-50 hover:ring-gray-300 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous slide"
          >
            <IcoMoonIcon name="chevron-left" className="relative top-px text-[13px]" />
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to projects slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'w-6 bg-gray-800' : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCurrentIndex(prev => Math.min(maxIndex, prev + 1))}
            disabled={!canGoNext}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-800 shadow-sm ring-1 ring-gray-200 transition hover:bg-gray-50 hover:ring-gray-300 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next slide"
          >
            <IcoMoonIcon name="chevron-right" className="relative top-px text-[13px]" />
          </button>
        </div>
      )}
    </div>
  );
};
