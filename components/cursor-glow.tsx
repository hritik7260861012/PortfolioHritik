"use client";

import { useEffect, useRef } from "react";

/**
 * A very subtle ambient glow that follows a fine pointer on desktop.
 * It never replaces the native cursor, is disabled for touch devices,
 * and respects prefers-reduced-motion.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    const element = glowRef.current;
    if (!element) return;

    let frame = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let currentX = targetX;
    let currentY = targetY;

    const render = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      element.style.transform = `translate3d(${currentX - 260}px, ${currentY - 260}px, 0)`;
      frame = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      element.style.opacity = "0.55";
    };

    const onPointerLeave = () => {
      element.style.opacity = "0";
    };

    element.style.opacity = "0";
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      data-cursor-glow
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden size-[520px] rounded-full opacity-0 blur-[90px] transition-opacity duration-500 md:block"
      style={{
        background:
          "radial-gradient(circle, var(--glow-primary) 0%, color-mix(in oklab, var(--glow-accent) 55%, transparent) 42%, transparent 70%)",
      }}
    />
  );
}
