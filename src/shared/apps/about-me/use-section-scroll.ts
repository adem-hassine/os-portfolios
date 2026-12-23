import { useEffect, type RefObject } from 'react';

interface Options {
  scrollRef: RefObject<HTMLDivElement | null>;
  sectionIds: string[];
  onChange: (id: string) => void;
}

// Highlights the sidebar item whose <section id="section-{id}"> is currently
// in view inside the scroll container.
export function useSectionScroll({ scrollRef, sectionIds, onChange }: Options) {
  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    const sections = sectionIds
      .map(id => root.querySelector(`#section-${id}`))
      .filter((el): el is Element => el !== null);

    const obs = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const first = visible[0];
        if (first) onChange(first.target.id.replace('section-', ''));
      },
      { root, threshold: [0.25, 0.5], rootMargin: '-10% 0px -60% 0px' },
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, [scrollRef, sectionIds, onChange]);
}
