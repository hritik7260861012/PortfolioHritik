"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/i18n/language-provider";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      const clamped = Math.min(Math.max(progress, 0), 1);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${clamped})`;
      }
      if (progressRef.current) {
        progressRef.current.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={progressRef}
      role="progressbar"
      aria-label={t("a11y.scrollProgress")}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      data-scroll-progress
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[linear-gradient(90deg,#7c3aed,#818cf8,#22d3ee)]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
