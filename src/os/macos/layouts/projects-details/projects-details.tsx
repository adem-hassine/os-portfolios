import { ProjectList } from '@/os/macos/layouts/home/components/projects';
import { useTheme } from '@/providers';
import { Carousel } from '@/os/macos/components';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import { PROJECTS } from '@/os/macos/data/projects';
import { Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { ProjectMarkdown } from './index.ts';

export function ProjectDetails() {
  const { t: tPages, i18n } = useTranslation('pages');
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const cardSurface = isDark
    ? {
        background: '#1f2937',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.45)',
      }
    : {
        background: '#fff',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      };
  const labelColor = isDark ? '#94a3b8' : '#94a3b8';
  const valueColor = isDark ? '#e5e7eb' : '#1e293b';
  const dividerColor = isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { projectId } = useParams();
  const [project, setProject] = useState(() => PROJECTS.find(p => p.id === projectId) || null);
  useEffect(() => {
    const foundProject = PROJECTS.find(p => p.id === projectId);

    if (foundProject) {
      setProject(foundProject);
      setCurrentImageIndex(0);
    } else {
      console.warn(`Project with id ${projectId} not found!`);
    }
  }, [projectId]);

  const getBadgeColors = (projectColor: string) => {
    switch (projectColor.toLowerCase()) {
      case 'red':
        return { badgeBg: 'rgba(220, 38, 38, 0.12)', badge: '#b91c1c' };
      case 'blue':
        return { badgeBg: 'rgba(37, 99, 235, 0.12)', badge: '#1d4ed8' };
      case 'green':
        return { badgeBg: 'rgba(22, 163, 74, 0.12)', badge: '#15803d' };
      case 'purple':
        return { badgeBg: 'rgba(147, 51, 234, 0.12)', badge: '#7e22ce' };
      case 'orange':
        return { badgeBg: 'rgba(234, 88, 12, 0.12)', badge: '#c2410c' };
      default:
        return { badgeBg: 'rgba(100, 116, 139, 0.12)', badge: '#334155' };
    }
  };

  const badgeColors = project ? getBadgeColors(project.projectColor) : getBadgeColors('default');
  const activeLanguage = i18n.resolvedLanguage ?? i18n.language;
  const localizedReadme = activeLanguage?.startsWith('fr') ? project?.readme?.fr : project?.readme?.en;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  // Track where a pointer press started so a swipe/drag doesn't accidentally open the lightbox.
  const pressStartRef = useRef<{ x: number; y: number } | null>(null);

  const gallery = project?.gallery ?? [];

  const isLightboxOpen = lightboxIndex !== null;
  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const showPrevImage = () => setLightboxIndex(prev => (prev === null ? prev : (prev - 1 + gallery.length) % gallery.length));
  const showNextImage = () => setLightboxIndex(prev => (prev === null ? prev : (prev + 1) % gallery.length));

  // While the lightbox is open: lock background scroll and wire up keyboard
  // controls (Esc / arrows). Keyed on the open/closed boolean so it toggles
  // exactly once per open/close and always restores scroll on close.
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrevImage();
      else if (e.key === 'ArrowRight') showNextImage();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLightboxOpen]);

  if (!project) {
    return null;
  }
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950">
      {/* Header */}
      <div
        className="sticky top-0 z-50 flex flex-wrap items-center gap-3 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-neutral-900 px-4 py-4 sm:px-6 lg:px-8"
        ref={containerRef}
      >
        <div className="h-5 w-px bg-slate-200 dark:bg-white/10" />
        <h2 className="text-2xl font-bold leading-tight text-slate-900 dark:text-neutral-100 sm:text-3xl">{project.projectName}</h2>
        <p className="text-sm text-slate-500 dark:text-neutral-400 sm:text-base">{project.companyName}</p>
      </div>

      <div className="mx-auto w-full max-w-[1500px] p-4 sm:p-6 xl:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)] lg:gap-8 xl:gap-10">
          {/* LEFT SIDEBAR */}
          <aside>
            <div
              style={{
                background: cardSurface.background,
                borderRadius: '1rem',
                border: cardSurface.border,
                padding: '1.25rem',
                boxShadow: cardSurface.boxShadow,
              }}
              className="lg:sticky lg:top-20"
            >
              {[
                { label: tPages('projectDetails.labels.role'), value: project.title },
                { label: tPages('projectDetails.labels.company'), value: project.companyName },
                { label: tPages('projectDetails.labels.sector'), value: project.sector },
                { label: tPages('projectDetails.labels.duration'), value: `${project.startDate} → ${project.endDate}` },
                { label: tPages('projectDetails.labels.type'), value: project.type },
              ].map(({ label, value }) => (
                <div key={label} style={{ marginBottom: '1.25rem', paddingBottom: '1.25rem', borderBottom: `1px solid ${dividerColor}` }}>
                  <p
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: labelColor,
                      marginBottom: '0.3rem',
                    }}
                  >
                    {label}
                  </p>
                  <p style={{ fontWeight: 600, color: valueColor, fontSize: '0.9rem' }}>{value}</p>
                </div>
              ))}

              <div>
                <p
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: labelColor,
                    marginBottom: '0.75rem',
                  }}
                >
                  {tPages('projectDetails.labels.skillsDeliverables')}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.skills?.map((s: string) => (
                    <span
                      key={s}
                      style={{
                        background: badgeColors.badgeBg,
                        color: badgeColors.badge,
                        padding: '0.2rem 0.6rem',
                        borderRadius: 99,
                        fontSize: '0.72rem',
                        fontWeight: 600,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <main>
            {/* Markdown */}
            <div
              style={{
                background: cardSurface.background,
                borderRadius: '1rem',
                border: cardSurface.border,
                padding: '1.25rem',
                boxShadow: cardSurface.boxShadow,
                marginBottom: '2rem',
                color: valueColor,
              }}
              className="sm:p-6 lg:p-8"
            >
              {localizedReadme && (
                <Suspense fallback={<div className="text-slate-500 dark:text-neutral-400">{tPages('projectDetails.loadingText')}</div>}>
                  <ProjectMarkdown content={localizedReadme} />
                </Suspense>
              )}
            </div>
            <div
              style={{
                background: cardSurface.background,
                borderRadius: '1rem',
                border: cardSurface.border,
                boxShadow: cardSurface.boxShadow,
                marginBottom: '2rem',
              }}
              className={'bg-light w-full hidden-false rounded-xl'}
            >
              <Carousel
                key={project.id}
                showDots
                dotsContainerClass="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-20"
                dotClass="w-9 h-2 rounded-full bg-white/70 shadow-[0_1px_4px_rgba(0,0,0,0.65)] ring-1 ring-black/25 hover:bg-white transition-all cursor-pointer"
                activeDotClass="w-9 h-2 rounded-full bg-white shadow-[0_1px_6px_rgba(0,0,0,0.8)] ring-2 ring-black/45 transition-all cursor-pointer"
                buttonClass="carousel-btn"
                buttonsContainerClass="flex justify-center gap-3 mt-3"
                items={(project.gallery ?? []) as string[]}
                startIndex={currentImageIndex}
                autoPlay={true}
                autoPlayInterval={2000}
                stopAutoPlayOnInteraction
                onSlideChange={index => setCurrentImageIndex(index)}
                onItemClick={index => openLightbox(index)}
                renderItem={(imageSrc: string, idx: number) => (
                  <div key={imageSrc} className="embla__slide w-full flex-[0_0_100%] relative group">
                    <div
                      className="image-container relative overflow-hidden cursor-zoom-in"
                      style={{ borderRadius: 12, aspectRatio: '16 / 9', width: '100%' }}
                      role="button"
                      tabIndex={0}
                      aria-label={tPages('projectDetails.viewImage', { defaultValue: 'View image' })}
                      onPointerDown={e => {
                        pressStartRef.current = { x: e.clientX, y: e.clientY };
                      }}
                      onClick={e => {
                        // Only open the lightbox on a genuine click, not the tail end of a swipe.
                        const start = pressStartRef.current;
                        pressStartRef.current = null;
                        if (start) {
                          const moved = Math.abs(e.clientX - start.x) + Math.abs(e.clientY - start.y);
                          if (moved > 8) return;
                        }
                        openLightbox(idx);
                      }}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openLightbox(idx);
                        }
                      }}
                    >
                      <img
                        src={imageSrc}
                        alt={`${project.projectName} - Image ${idx + 1}`}
                        width={1280}
                        height={720}
                        loading={idx === currentImageIndex ? 'eager' : 'lazy'}
                        decoding="async"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          borderRadius: 12,
                          transition: 'transform 0.7s ease',
                        }}
                      />

                      {/* Image counter */}
                      <div
                        className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1"
                        style={{ fontSize: 10, color: '#fff', fontWeight: 600 }}
                      >
                        {idx + 1}/{project.gallery.length}
                      </div>
                    </div>
                  </div>
                )}
              />
            </div>
          </main>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[1500px] px-4 pb-8 sm:px-6 xl:px-8">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-neutral-100">{tPages('projectDetails.seeMoreProjects')}</h2>
          <p className="text-gray-500 dark:text-neutral-400">{tPages('projectDetails.seeMoreSubtitle')}</p>
        </div>

        <ProjectList
          onExtraClick={() => {
            containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          selectedProjectId={project?.id}
        />
      </div>

      {/* Image lightbox — rendered in a portal on document.body so it escapes
          the transformed/scaled desktop window and covers the full viewport. */}
      {lightboxIndex !== null
        && gallery[lightboxIndex]
        && createPortal(
          <div
            className="lightbox-overlay fixed inset-0 z-[9999] flex flex-col bg-black/90 backdrop-blur-sm"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
          >
            {/* Top bar: counter + close button */}
            <div
              className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6"
              onClick={e => e.stopPropagation()}
            >
              {gallery.length > 1 ? (
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold tabular-nums text-white/90 ring-1 ring-white/15">
                  {lightboxIndex + 1} / {gallery.length}
                </span>
              ) : (
                <span />
              )}
              <button
                onClick={closeLightbox}
                aria-label={tPages('projectDetails.close', { defaultValue: 'Close' })}
                title={tPages('projectDetails.close', { defaultValue: 'Close' })}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/25 transition-all hover:scale-110 hover:bg-white/25 hover:ring-white/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <IcoMoonIcon name="close" className="text-lg text-white" />
              </button>
            </div>

            {/* Main image area */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-6">
              {/* Prev / Next */}
              {gallery.length > 1 && (
                <>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      showPrevImage();
                    }}
                    aria-label="Previous image"
                    className="absolute left-2 sm:left-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-all hover:scale-110 hover:bg-white/25"
                  >
                    <IcoMoonIcon name="chevron-left" className="text-white" />
                  </button>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      showNextImage();
                    }}
                    aria-label="Next image"
                    className="absolute right-2 sm:right-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-all hover:scale-110 hover:bg-white/25"
                  >
                    <IcoMoonIcon name="chevron-right" className="text-white" />
                  </button>
                </>
              )}

              {/* Image */}
              <img
                key={lightboxIndex}
                src={gallery[lightboxIndex]}
                alt={`${project.projectName} - Image ${lightboxIndex + 1}`}
                onClick={e => e.stopPropagation()}
                className="lightbox-image max-h-full max-w-full rounded-xl object-contain shadow-2xl"
              />
            </div>

            {/* Thumbnail strip with active / inactive states */}
            {gallery.length > 1 && (
              <div className="flex justify-center border-t border-white/10 px-3 py-4 sm:px-6" onClick={e => e.stopPropagation()}>
                <div className="no-scroll-bar flex max-w-full gap-2 overflow-x-auto px-1">
                  {gallery.map((thumbSrc, i) => (
                    <button
                      key={thumbSrc}
                      onClick={() => setLightboxIndex(i)}
                      aria-label={`Go to image ${i + 1}`}
                      aria-current={i === lightboxIndex}
                      className={`relative h-20 w-32 shrink-0 cursor-pointer overflow-hidden rounded-lg ring-2 transition-all sm:h-24 sm:w-40 ${
                        i === lightboxIndex ? 'opacity-100 ring-white' : 'opacity-50 ring-transparent hover:opacity-90 hover:ring-white/40'
                      }`}
                    >
                      <img src={thumbSrc} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}
