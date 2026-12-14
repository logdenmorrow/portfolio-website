"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { type PointerEvent, type ReactNode } from "react";

type FloatingProjectCardProps = {
  children: ReactNode;
  className: string;
  index: number;
  wrapperClassName?: string;
};

const spring = { stiffness: 245, damping: 26 };

export function FloatingProjectCard({
  children,
  className,
  index,
  wrapperClassName,
}: FloatingProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  function reset() {
    x.set(0);
    y.set(0);
  }

  function repel(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;

    // Measure the stationary wrapper so moving the card cannot move its hit area.
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - left) / width * 2 - 1;
    const dy = (event.clientY - top) / height * 2 - 1;
    const direction = Math.max(0.25, Math.hypot(dx, dy));

    x.set(-dx / direction * 15);
    y.set(-dy / direction * 20);
  }

  return (
    <div className={wrapperClassName} onPointerMove={repel} onPointerLeave={reset} onPointerCancel={reset}>
      <motion.article
        className={className}
        style={{
          x,
          y,
          animationDelay: `-${1 + index * 1.15}s`,
          animationDuration: `${6.5 + index * 0.45}s`,
        }}
      >
        {children}
      </motion.article>
    </div>
  );
}
