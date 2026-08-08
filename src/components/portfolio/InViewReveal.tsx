"use client";

import { type ReactNode, useEffect, useRef } from "react";

type InViewRevealProps = {
  children: ReactNode;
  className?: string;
};

export function InViewReveal({ children, className }: InViewRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      root.dataset.inView = "true";
      return;
    }

    root.dataset.motionReady = "true";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          root.dataset.inView = "true";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.14 },
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
