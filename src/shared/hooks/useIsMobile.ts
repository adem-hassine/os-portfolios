import { useState, useEffect } from "react";

/**
 * Hook to detect if the screen size is mobile based on a breakpoint.
 * @param breakpoint - Tailwind's default "sm" = 640px
 */
export default function useIsMobile(breakpoint: number = 640) {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    // More reliable initial state detection
    if (typeof window === "undefined") return false;
    return window.innerWidth < breakpoint;
  });

  useEffect(() => {
    const handleResize = () => {
      const newIsMobile = window.innerWidth < breakpoint;
      setIsMobile(newIsMobile);
    };

    // Check immediately on mount to ensure correct initial state
    handleResize();

    // Attach resize listener
    window.addEventListener("resize", handleResize);

    // Also listen for orientation changes on mobile devices
    window.addEventListener("orientationchange", () => {
      // Small delay to ensure dimensions are updated after orientation change
      setTimeout(handleResize, 100);
    });

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, [breakpoint]);

  return isMobile;
}
