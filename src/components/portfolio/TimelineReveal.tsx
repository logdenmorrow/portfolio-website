"use client";

import { type ReactNode, useEffect, useRef } from "react";

type TimelineRevealProps = {
  children: ReactNode;
};

export function TimelineReveal({ children }: TimelineRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!root || reducedMotion) {
      return;
    }

    root.dataset.motionReady = "true";

    const entries = Array.from(
      root.querySelectorAll<HTMLElement>(".timeline-entry"),
    );

    const observer = new IntersectionObserver(
      (observedEntries) => {
        for (const observedEntry of observedEntries) {
          if (observedEntry.isIntersecting) {
            (observedEntry.target as HTMLElement).dataset.inView = "true";
            observer.unobserve(observedEntry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.18 },
    );

    for (const entry of entries) {
      observer.observe(entry);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="timeline-reveal">
      {children}
    </div>
  );
}
