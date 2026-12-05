"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import {
  skillCategories,
  skillFilterLabelKeys,
  type SkillFilterKey,
} from "@/data/skills";
import { useLanguage } from "@/lib/i18n/language-provider";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CategoryGlyph, SkillGlyph } from "@/components/ui/tech-icon";
import type { Skill } from "@/data/skills";

const filters: SkillFilterKey[] = [
  "all",
  "languages",
  "backend",
  "frontend",
  "database",
  "tools",
  "core",
];

function SkillIconBadge({ skill, size = "sm" }: { skill: Skill; size?: "sm" | "lg" }) {
  const color = skill.mono ? "var(--foreground)" : skill.color;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg border border-border/70 transition-transform duration-300 group-hover:scale-105",
        size === "sm" ? "size-9" : "size-10",
      )}
      style={{
        color: `color-mix(in oklab, ${color} 72%, var(--foreground))`,
        backgroundColor: `color-mix(in oklab, ${color} 9%, transparent)`,
        borderColor: `color-mix(in oklab, ${color} 18%, var(--border))`,
      }}
    >
      <SkillGlyph icon={skill.icon} className={size === "sm" ? "size-4" : "size-[1.15rem]"} />
    </span>
  );
}

export function Skills() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<SkillFilterKey>("all");

  const visibleCategories = useMemo(
    () =>
      filter === "all"
        ? skillCategories
        : skillCategories.filter((category) => category.id === filter),
    [filter],
  );

  return (
    <section id="skills" aria-labelledby="skills-title" className="section relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,var(--glow-primary),transparent_65%)] opacity-60"
      />
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrowKey="skills.eyebrow"
          titleKey="skills.title"
          subtitleKey="skills.subtitle"
        />

        <Reveal delay={0.05}>
          <div
            role="group"
            aria-label={t("skills.filterLabel")}
            className="scrollbar-none mt-8 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition-all duration-300",
                  filter === item
                    ? "border-primary/35 bg-primary/10 text-foreground shadow-[0_0_24px_-14px_var(--glow-primary)]"
                    : "border-border bg-card/50 text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
              >
                {t(skillFilterLabelKeys[item])}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          key={filter}
          className={cn(
            "mt-7 grid gap-4 animate-fade-in",
            filter === "all" ? "lg:grid-cols-2" : "grid-cols-1",
          )}
        >
          {visibleCategories.map((category, categoryIndex) => (
            <Reveal key={category.id} delay={categoryIndex * 0.05}>
              <div className="card-surface group/category h-full overflow-hidden rounded-xl">
                <div className="flex items-start gap-3 border-b border-border/70 bg-muted/20 p-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-gradient-to-br from-primary/[0.14] to-accent/[0.08] text-primary">
                    <CategoryGlyph icon={category.icon} className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-foreground">
                        {t(category.nameKey)}
                      </h3>
                      <span className="font-mono text-[9px] tabular-nums text-muted-foreground/70">
                        {String(category.skills.length).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                      {t(category.descriptionKey)}
                    </p>
                  </div>
                </div>

                {filter === "all" ? (
                  <ul className="p-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors duration-200 hover:bg-muted/50"
                      >
                        <SkillIconBadge skill={skill} />
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium text-foreground">
                            {skill.name}
                          </p>
                          <p className="truncate text-[10.5px] text-muted-foreground">
                            {t(skill.descriptionKey)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 xl:grid-cols-3">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group flex items-start gap-3 rounded-lg border border-transparent p-2.5 transition-colors duration-200 hover:border-border hover:bg-muted/40"
                      >
                        <SkillIconBadge skill={skill} size="lg" />
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium text-foreground">
                            {skill.name}
                          </p>
                          <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted-foreground">
                            {t(skill.descriptionKey)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 flex items-center gap-2 text-[11px] text-muted-foreground/80">
            <Info className="size-3.5 shrink-0 text-primary/80" aria-hidden="true" />
            {t("skills.footnote")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
