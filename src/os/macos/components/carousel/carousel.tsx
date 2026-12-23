import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

interface CarouselProps<T> {
  // Core props
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  controllersPosition?: 'top' | 'bottom';
  // Behavior props
  startIndex?: number;
  enableFade?: boolean;
  onSlideChange?: (index: number) => void;

  onItemClick?: (index: number) => void;

  autoPlay?: boolean;
  autoPlayInterval?: number;
  stopAutoPlayOnInteraction?: boolean;

  // Layout props
  showDots?: boolean;
  showButtons?: boolean;
  containerClass?: string;

  // Styling dots (Tailwind classes)
  dotsContainerClass?: string;
  dotClass?: string;
  activeDotClass?: string;

  // Styling buttons (Tailwind classes)
  buttonsContainerClass?: string;
  buttonClass?: string;
  buttonIconClass?: string;
}

export function Carousel<T>({
  items,
  renderItem,
  startIndex = 0,
  enableFade = false,
  onSlideChange,
  onItemClick,
  autoPlay = false,
  autoPlayInterval = 3000,
  stopAutoPlayOnInteraction = false,
  showDots = false,
  showButtons,
  dotsContainerClass,
  dotClass,
  activeDotClass,
  controllersPosition = 'bottom',
  buttonsContainerClass,
  buttonClass,
  buttonIconClass,
  containerClass,
}: CarouselProps<T>) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoPlayStopped, setIsAutoPlayStopped] = useState(false);

  // Ref to track the autoplay timer so we can clear/restart it on manual navigation
  const autoPlayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Ref to track whether the carousel is paused (e.g. on hover)
  const isPausedRef = useRef(false);
  const isAutoPlayStoppedRef = useRef(false);
  // Refs for swipe tracking
  const slidesContainerRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const swipeLockedRef = useRef<'horizontal' | 'vertical' | null>(null);

  const SWIPE_THRESHOLD = 50;
  const DIRECTION_LOCK_THRESHOLD = 8;

  // Keep the latest onSlideChange without making it a dependency of the
  // memoized callbacks (which would recreate timers on every parent render).
  const onSlideChangeRef = useRef(onSlideChange);
  useEffect(() => {
    onSlideChangeRef.current = onSlideChange;
  }, [onSlideChange]);

  useEffect(() => {
    setCurrentIndex(startIndex);
    setDragOffset(0);
    setIsDragging(false);
  }, [startIndex]);


  const hasMountedRef = useRef(false);
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    onSlideChangeRef.current?.(currentIndex);
  }, [currentIndex]);

  useEffect(() => {
    setIsAutoPlayStopped(false);
    isAutoPlayStoppedRef.current = false;
    isPausedRef.current = false;
  }, [items]);

  const goToSlide = useCallback(
    (index: number) => {
      // Infinity loop: wrap the index
      const totalItems = items.length;
      const wrappedIndex = ((index % totalItems) + totalItems) % totalItems;

      if (enableFade) {
        setIsTransitioning(true);
        setTimeout(() => {
          setCurrentIndex(wrappedIndex);
          setTimeout(() => setIsTransitioning(false), 50);
        }, 150);
      } else {
        setCurrentIndex(wrappedIndex);
      }
    },
    [enableFade, items.length],
  );

  // ─── AutoPlay logic ───────────────────────────────────────────────────────

  const scheduleNext = useCallback(() => {
    if (!autoPlay || isAutoPlayStoppedRef.current || items.length <= 1) return;

    if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);

    autoPlayTimerRef.current = setTimeout(() => {
      if (!isPausedRef.current) {
        setCurrentIndex(prev => (prev + 1) % items.length);
      }
      scheduleNext();
    }, autoPlayInterval);
  }, [autoPlay, autoPlayInterval, isAutoPlayStopped, items.length]);

  useEffect(() => {
    scheduleNext();
    return () => {
      if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    };
  }, [scheduleNext]);

  const stopAutoPlay = useCallback(() => {
    if (!autoPlay || !stopAutoPlayOnInteraction) return;

    isAutoPlayStoppedRef.current = true;
    setIsAutoPlayStopped(true);
    isPausedRef.current = true;
    if (autoPlayTimerRef.current) {
      clearTimeout(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
  }, [autoPlay, stopAutoPlayOnInteraction]);

  // Reset timer when user navigates manually so the interval restarts cleanly
  const goToSlideAndResetTimer = useCallback(
    (index: number) => {
      stopAutoPlay();
      goToSlide(index);
      if (autoPlay && !stopAutoPlayOnInteraction) {
        if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
        scheduleNext();
      }
    },
    [goToSlide, autoPlay, scheduleNext, stopAutoPlay, stopAutoPlayOnInteraction],
  );

  const scrollPrev = () => goToSlideAndResetTimer(currentIndex - 1);
  const scrollNext = () => goToSlideAndResetTimer(currentIndex + 1);
  const scrollTo = (index: number) => goToSlideAndResetTimer(index);

  const handleMouseEnter = () => {
    isPausedRef.current = true;
  };
  const handleMouseLeave = () => {
    if (isAutoPlayStoppedRef.current) return;
    isPausedRef.current = false;
    // Reschedule in case the timer fired while paused and didn't advance
    if (autoPlay) scheduleNext();
  };

  // ─── Swipe gesture logic ──────────────────────────────────────────────────

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (items.length <= 1) return;
    // Ignore secondary buttons (right-click, middle-click) on mouse
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    stopAutoPlay();
    touchStartXRef.current = e.clientX;
    touchStartYRef.current = e.clientY;
    swipeLockedRef.current = null;
    isPausedRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.clientX - touchStartXRef.current;
    const dy = e.clientY - touchStartYRef.current;

    // Lock direction once the user has moved past a small threshold so we
    // don't hijack vertical page scroll for near-vertical drags.
    if (swipeLockedRef.current === null) {
      if (Math.abs(dx) > DIRECTION_LOCK_THRESHOLD || Math.abs(dy) > DIRECTION_LOCK_THRESHOLD) {
        swipeLockedRef.current = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical';
      }
    }

    if (swipeLockedRef.current === 'horizontal') {
      setDragOffset(dx);
    }
  };

  const resetSwipeState = () => {
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    swipeLockedRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
    isPausedRef.current = isAutoPlayStoppedRef.current;
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const delta = dragOffset;
    const wasHorizontal = swipeLockedRef.current === 'horizontal';

    const wasTap = swipeLockedRef.current === null;
    resetSwipeState();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (wasHorizontal && Math.abs(delta) > SWIPE_THRESHOLD) {
      if (delta < 0) scrollNext();
      else scrollPrev();
    } else {
      if (wasTap && onItemClick) onItemClick(currentIndex);
      if (autoPlay && !isAutoPlayStoppedRef.current) scheduleNext();
    }
  };

  const renderControllers = useMemo(() => {
    return (
      items.length > 1 && (
        <div className={`${containerClass}`}>
          {showDots && (
            <div className={dotsContainerClass || 'flex items-center space-x-2'}>
              {items.map((item, idx) => (
                <button
                  key={(item as any)?.id ?? idx}
                  onClick={() => scrollTo(idx)}
                  className={
                    activeDotClass && dotClass
                      ? `transition-all cursor-pointer ${idx === currentIndex ? activeDotClass : dotClass}`
                      : `rounded-full transition-all cursor-pointer`
                  }
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}

          {showButtons && (
            <div className={buttonsContainerClass}>
              <button onClick={scrollPrev} className={buttonClass} aria-label="Previous slide">
                <IcoMoonIcon name="chevron-left" className={buttonIconClass || 'text-white'} />
              </button>
              <button onClick={scrollNext} className={buttonClass} aria-label="Next slide">
                <IcoMoonIcon name="chevron-right" className={buttonIconClass || 'text-white'} />
              </button>
            </div>
          )}
        </div>
      )
    );
  }, [currentIndex, items.length]);

  return (
    <div
      className="w-full relative"
      onMouseEnter={autoPlay ? handleMouseEnter : undefined}
      onMouseLeave={autoPlay ? handleMouseLeave : undefined}
    >
      {controllersPosition === 'top' && renderControllers}

      <div
        ref={slidesContainerRef}
        className={`overflow-hidden touch-pan-y select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onDragStart={e => e.preventDefault()}
      >
        <div
          className={`flex ${
            isDragging ? '' : enableFade ? 'transition-opacity duration-300 ease-in-out' : 'transition-transform duration-300 ease-in-out'
          }`}
          style={{
            transform: enableFade ? 'translateX(0)' : `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
            opacity: enableFade && isTransitioning ? 0 : 1,
          }}
        >
          {enableFade ? (
            <div key={(items[currentIndex] as any)?.id ?? currentIndex} className="w-full flex-shrink-0">
              {items[currentIndex] ? renderItem(items[currentIndex], currentIndex) : null}
            </div>
          ) : (
            items.map((item, idx) => (
              <div key={(item as any)?.id ?? idx} className="w-full flex-shrink-0">
                {item ? renderItem(item, idx) : null}
              </div>
            ))
          )}
        </div>
      </div>

      {controllersPosition === 'bottom' && renderControllers}
    </div>
  );
}
