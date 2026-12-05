"use client";

import { useLanguage } from "@/lib/i18n/language-provider";
import { marqueeSkills } from "@/data/skills";

export function TechMarquee() {
  const { t } = useLanguage();
  const items = [...marqueeSkills, ...marqueeSkills];

  return (
    <div className="relative border-y border-border/70 bg-card/30 py-3.5">
      <div className="container-page flex items-center gap-6">
        <span className="hidden shrink-0 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/70 sm:block">
          {t("hero.marqueeTitle")}
        </span>
        <div className="mask-fade-x relative flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-8">
            {items.map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                aria-hidden={index >= marqueeSkills.length}
                className="flex items-center gap-8 whitespace-nowrap text-[11px] font-medium text-muted-foreground"
              >
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                  />
                  {skill}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
