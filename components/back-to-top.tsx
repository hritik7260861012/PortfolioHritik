"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { cn, prefersReducedMotion } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      data-back-to-top
      onClick={() =>
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
      }
      aria-label={t("a11y.backToTop")}
      title={t("a11y.backToTop")}
      className={cn(
        "fixed bottom-5 right-5 z-40 inline-flex size-11 items-center justify-center rounded-full",
        "border border-border bg-card/90 text-foreground shadow-lift backdrop-blur-md",
        "transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary",
        "animate-fade-in sm:bottom-7 sm:right-7",
      )}
    >
      <ArrowUp className="size-4" aria-hidden="true" />
    </button>
  );
}
