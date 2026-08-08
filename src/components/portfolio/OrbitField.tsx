"use client";

import {
  motion,
  type MotionValue,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { type RefObject, useEffect, useRef, useState } from "react";

type OrbitNode = {
  label: string;
  className: string;
};

type OrbitFieldProps = {
  nodes: OrbitNode[];
};

type PointerState = {
  active: boolean;
  fine: boolean;
};

type OrbitNodePillProps = {
  node: OrbitNode;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  pointerStateRef: RefObject<PointerState>;
};

const driftProfiles = [
  { x: 24, y: 16, rotate: 0.8, duration: 5200, phase: 0.2 },
  { x: -18, y: 25, rotate: -0.7, duration: 6800, phase: 1.5 },
  { x: 21, y: -22, rotate: 0.9, duration: 4600, phase: 2.7 },
  { x: -26, y: -14, rotate: -0.8, duration: 7600, phase: 3.9 },
  { x: 15, y: 28, rotate: 0.6, duration: 5900, phase: 5.1 },
  { x: -22, y: 19, rotate: -0.9, duration: 8100, phase: 0.8 },
];

const POINTER_RADIUS = 170;
const MAX_REPEL = 34;

function OrbitNodePill({
  node,
  index,
  pointerX,
  pointerY,
  pointerStateRef,
}: OrbitNodePillProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const xTarget = useMotionValue(0);
  const yTarget = useMotionValue(0);
  const rotateTarget = useMotionValue(0);
  const scaleTarget = useMotionValue(1);

  const x = useSpring(xTarget, { stiffness: 120, damping: 18, mass: 0.8 });
  const y = useSpring(yTarget, { stiffness: 120, damping: 18, mass: 0.8 });
  const rotate = useSpring(rotateTarget, {
    stiffness: 110,
    damping: 20,
    mass: 0.8,
  });
  const scale = useSpring(scaleTarget, {
    stiffness: 180,
    damping: 18,
    mass: 0.7,
  });

  useAnimationFrame((time) => {
    if (reducedMotion) {
      xTarget.set(0);
      yTarget.set(0);
      rotateTarget.set(0);
      scaleTarget.set(1);
      return;
    }

    const profile = driftProfiles[index % driftProfiles.length];
    const cycle = (time / profile.duration) * Math.PI * 2 + profile.phase;
    const arc = Math.sin(cycle * 0.52 + profile.phase) * 6;
    let proximity = 0;
    let repelX = 0;
    let repelY = 0;

    if (pointerStateRef.current.active && pointerStateRef.current.fine) {
      const rect = nodeRef.current?.getBoundingClientRect();

      if (rect) {
        const nodeCenterX = rect.left + rect.width / 2;
        const nodeCenterY = rect.top + rect.height / 2;
        const deltaX = nodeCenterX - pointerX.get();
        const deltaY = nodeCenterY - pointerY.get();
        const distance = Math.max(Math.hypot(deltaX, deltaY), 1);

        proximity = Math.max(0, 1 - distance / POINTER_RADIUS);

        if (!hovered && proximity > 0) {
          const repel = proximity * MAX_REPEL;
          repelX = (deltaX / distance) * repel;
          repelY = (deltaY / distance) * repel;
        }
      }
    }

    const settle = hovered ? 0 : Math.max(0.35, 1 - proximity * 0.58);
    const idleX = (Math.sin(cycle) * profile.x + arc) * settle;
    const idleY = Math.cos(cycle * 0.84) * profile.y * settle;
    const idleRotate = Math.sin(cycle * 0.7) * profile.rotate * settle;

    xTarget.set(hovered ? 0 : idleX + repelX);
    yTarget.set(hovered ? 0 : idleY + repelY);
    rotateTarget.set(hovered ? 0 : idleRotate);
    scaleTarget.set(hovered ? 1.05 : 1 + proximity * 0.018);
  });

  return (
    <motion.div
      ref={nodeRef}
      className={`orbit-node absolute rounded-full px-4 py-2 text-sm font-semibold text-[var(--foreground)] shadow-[0_16px_36px_rgba(91,134,171,0.16)] ${node.className}`}
      style={{ x, y, rotate, scale }}
      onPointerEnter={() => {
        if (pointerStateRef.current.fine && !reducedMotion) {
          setHovered(true);
        }
      }}
      onPointerLeave={() => setHovered(false)}
    >
      {node.label}
    </motion.div>
  );
}

function OrbitCenter({
  pointerX,
  pointerY,
  pointerStateRef,
}: Pick<OrbitNodePillProps, "pointerX" | "pointerY" | "pointerStateRef">) {
  const centerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const xTarget = useMotionValue(0);
  const yTarget = useMotionValue(0);
  const scaleTarget = useMotionValue(1);

  const x = useSpring(xTarget, { stiffness: 80, damping: 22, mass: 1 });
  const y = useSpring(yTarget, { stiffness: 80, damping: 22, mass: 1 });
  const scale = useSpring(scaleTarget, { stiffness: 90, damping: 24, mass: 1 });

  useAnimationFrame((time) => {
    if (reducedMotion) {
      xTarget.set(0);
      yTarget.set(0);
      scaleTarget.set(1);
      return;
    }

    const cycle = (time / 7200) * Math.PI * 2;
    let pointerXOffset = 0;
    let pointerYOffset = 0;
    let proximity = 0;

    if (pointerStateRef.current.active && pointerStateRef.current.fine) {
      const rect = centerRef.current?.getBoundingClientRect();

      if (rect) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = pointerX.get() - centerX;
        const deltaY = pointerY.get() - centerY;
        const distance = Math.max(Math.hypot(deltaX, deltaY), 1);

        proximity = Math.max(0, 1 - distance / 240);
        pointerXOffset = (deltaX / distance) * proximity * 8;
        pointerYOffset = (deltaY / distance) * proximity * 8;
      }
    }

    xTarget.set(Math.sin(cycle) * 5 + pointerXOffset);
    yTarget.set(Math.cos(cycle * 0.83) * 7 + pointerYOffset);
    scaleTarget.set(1 + Math.sin(cycle * 0.72) * 0.02 + proximity * 0.01);
  });

  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <motion.div
        ref={centerRef}
        className="soft-sheen grid size-40 place-items-center rounded-full border border-white shadow-[0_28px_70px_rgba(91,134,171,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] sm:size-48"
        style={{ x, y, scale }}
      >
        <div className="grid size-24 place-items-center rounded-full bg-white text-center shadow-[inset_0_1px_0_rgba(255,255,255,1),0_18px_40px_rgba(98,201,239,0.18)]">
          <span className="font-mono text-3xl font-bold text-[var(--cyan-deep)]">
            LN
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function OrbitField({ nodes }: OrbitFieldProps) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const pointerStateRef = useRef<PointerState>({ active: false, fine: false });

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(pointer: fine)");

    const syncPointer = () => {
      pointerStateRef.current.fine = finePointerQuery.matches;
    };

    syncPointer();
    finePointerQuery.addEventListener("change", syncPointer);

    return () => finePointerQuery.removeEventListener("change", syncPointer);
  }, []);

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[36rem]"
      aria-label="Technology map"
      onPointerMove={(event) => {
        if (!pointerStateRef.current.fine) {
          return;
        }

        pointerStateRef.current.active = true;
        pointerX.set(event.clientX);
        pointerY.set(event.clientY);
      }}
      onPointerLeave={() => {
        pointerStateRef.current.active = false;
      }}
    >
      <div className="absolute inset-8 rounded-full border border-dashed border-[rgba(22,126,166,0.22)]" />
      <div className="absolute inset-20 rounded-full border border-[rgba(155,140,255,0.18)]" />

      <OrbitCenter
        pointerX={pointerX}
        pointerY={pointerY}
        pointerStateRef={pointerStateRef}
      />

      {nodes.map((node, index) => (
        <OrbitNodePill
          key={node.label}
          node={node}
          index={index}
          pointerX={pointerX}
          pointerY={pointerY}
          pointerStateRef={pointerStateRef}
        />
      ))}

      <div className="absolute bottom-0 left-1/2 w-[82%] -translate-x-1/2 rounded-[999px] bg-white/78 px-5 py-4 text-center text-sm leading-6 text-[var(--ink-soft)] shadow-[0_22px_60px_rgba(91,134,171,0.16)] backdrop-blur">
        School IT, home lab projects, and software experiments.
      </div>
    </div>
  );
}
