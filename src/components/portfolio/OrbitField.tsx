"use client";

import { Bodies, Body, Composite, Engine } from "matter-js";
import { useEffect, useRef } from "react";

type OrbitNode = {
  label: string;
  className: string;
};

export function OrbitField({ nodes }: { nodes: OrbitNode[] }) {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const pills = Array.from(field.querySelectorAll<HTMLElement>("[data-orbit-pill]"));
    const hubElement = field.querySelector<HTMLElement>(".orbit-hub");
    const interactive = window.matchMedia("(min-width: 640px) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let dispose = () => {};

    function setup() {
      dispose();
      if (!field || !interactive.matches) return;

      const center = field.clientWidth / 2;
      const radius = center - 8;
      if (radius < 180) return;
      const engine = Engine.create({ gravity: { x: 0, y: 0 } });
      // Tangent wall segments form the circular boundary without a canvas.
      const wallCount = 32;
      const walls = Array.from({ length: wallCount }, (_, i) => {
        const angle = i * Math.PI * 2 / wallCount;
        return Bodies.rectangle(
          center + Math.cos(angle) * (radius + 12),
          center + Math.sin(angle) * (radius + 12),
          24,
          2 * (radius + 12) * Math.tan(Math.PI / wallCount) + 3,
          { angle, isStatic: true },
        );
      });
      const hubRadius = (hubElement?.offsetWidth ?? 128) / 2;
      const hub = Bodies.circle(center, center, hubRadius + 3, { isStatic: true });
      const sizes = pills.map((pill) => ({ width: pill.offsetWidth, height: pill.offsetHeight }));
      const bodies = pills.map((pill, i) => {
        const angle = (i / pills.length - 0.25) * Math.PI * 2;
        const distance = radius * 0.7;
        const { width, height } = sizes[i];
        const body = Bodies.rectangle(
          center + Math.cos(angle) * distance,
          center + Math.sin(angle) * distance,
          width, height,
          { chamfer: { radius: height / 2 }, restitution: 0.74, friction: 0, frictionAir: 0.016, inertia: Infinity },
        );
        Body.setVelocity(body, { x: -Math.sin(angle) * 0.35, y: Math.cos(angle) * 0.35 });
        return body;
      });
      Composite.add(engine.world, [...walls, hub, ...bodies]);

      let previous: { x: number; y: number; time: number } | undefined;
      function push(event: PointerEvent) {
        if (event.pointerType === "touch" || !field) return;
        const rect = field.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const last = previous;
        previous = { x, y, time: event.timeStamp };
        if (!last) return;
        const dx = x - last.x;
        const dy = y - last.y;
        const travel = Math.hypot(dx, dy);
        if (travel < 0.5) return;
        const speed = Math.min(2.8, travel / Math.max(4, event.timeStamp - last.time));
        const reach = 42 + speed * 10;
        for (const body of bodies) {
          const along = Math.max(0, Math.min(1, ((body.position.x - last.x) * dx + (body.position.y - last.y) * dy) / (travel * travel)));
          const awayX = body.position.x - last.x - dx * along;
          const awayY = body.position.y - last.y - dy * along;
          const distance = Math.hypot(awayX, awayY);
          if (distance >= reach) continue;
          const strength = speed * 0.8 * (1 - distance / reach);
          Body.setVelocity(body, {
            x: body.velocity.x + (dx / travel + awayX / reach) * strength,
            y: body.velocity.y + (dy / travel + awayY / reach) * strength,
          });
        }
      }

      function clearPointer() { previous = undefined; }
      let frame = 0;
      let lastFrame = 0;
      function tick(time: number) {
        if (time - lastFrame >= 1000 / 120) {
          Engine.update(engine, Math.min(1000 / 60, time - lastFrame));
          lastFrame = time;
          bodies.forEach((body, i) => {
            const speed = Body.getSpeed(body);
            if (speed < 1) {
              const phase = time / (1700 + i * 110) + i * 2.4;
              const drift = (1 - speed) * 0.022;
              Body.setVelocity(body, {
                x: body.velocity.x + Math.cos(phase) * drift,
                y: body.velocity.y + Math.sin(phase) * drift,
              });
            }
            if (speed > 10) Body.setSpeed(body, 10);
            const dx = body.position.x - center;
            const dy = body.position.y - center;
            // Recover a pill if a resize or a pileup pushes it through a wall.
            if (Math.hypot(dx, dy) > radius) {
              Body.setPosition(body, { x: center + dx * 0.7, y: center + dy * 0.7 });
            }
            const { width, height } = sizes[i];
            pills[i].style.transform = `translate3d(${body.position.x - width / 2}px, ${body.position.y - height / 2}px, 0)`;
          });
        }
        frame = requestAnimationFrame(tick);
      }
      field.dataset.physics = "active";
      field.addEventListener("pointermove", push);
      field.addEventListener("pointerleave", clearPointer);
      frame = requestAnimationFrame(tick);
      dispose = () => {
        cancelAnimationFrame(frame);
        field.removeEventListener("pointermove", push);
        field.removeEventListener("pointerleave", clearPointer);
        delete field.dataset.physics;
        pills.forEach((pill) => pill.style.removeProperty("transform"));
        Engine.clear(engine);
      };
    }

    const observer = new ResizeObserver(setup);
    observer.observe(field);
    interactive.addEventListener("change", setup);
    return () => {
      observer.disconnect();
      interactive.removeEventListener("change", setup);
      dispose();
    };
  }, []);

  return (
    <div ref={fieldRef} className="orbit-field relative mx-auto aspect-square w-full max-w-[36rem]" aria-label="Technology map">
      <div className="orbit-boundary pointer-events-none absolute inset-8 rounded-full border border-dashed border-[rgba(22,126,166,0.22)]" />
      <div className="pointer-events-none absolute inset-[20%] rounded-full border border-[rgba(155,140,255,0.18)]" />
      <div className="orbit-hub soft-sheen pointer-events-none absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white shadow-[0_28px_70px_rgba(91,134,171,0.22)] sm:size-32">
        <span className="font-mono text-3xl font-bold text-[var(--cyan-deep)]">LN</span>
      </div>
      {nodes.map((node) => (
        <div key={node.label} data-orbit-pill className={`orbit-node absolute whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-semibold text-[var(--foreground)] shadow-[0_16px_36px_rgba(91,134,171,0.16)] sm:px-4 sm:text-sm ${node.className}`}>
          {node.label}
        </div>
      ))}
    </div>
  );
}
