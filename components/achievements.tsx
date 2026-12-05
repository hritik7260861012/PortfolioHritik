"use client";

import { Calendar, Sparkles, Trophy, Users } from "lucide-react";
import { achievement } from "@/data/certifications";
import { useLanguage } from "@/lib/i18n/language-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";

export function Achievements() {
  const { t, tList } = useLanguage();
  const bullets = tList(achievement.bulletsKey);
  const tags = tList(achievement.tagsKey);

  return (
    <section aria-labelledby="achievements-title" className="section pt-0 lg:pt-0">
      <div className="container-page">
        <SectionHeading
          id="achievements-title"
          index="07"
          eyebrowKey="achievements.eyebrow"
          titleKey="achievements.title"
          subtitleKey="achievements.subtitle"
        />

        <Reveal delay={0.05}>
          <div className="ring-gradient card-surface relative mt-8 overflow-hidden rounded-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,var(--glow-primary),transparent_55%)]"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/[0.08] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-amber-700 dark:text-amber-300">
                    <Trophy className="size-3" aria-hidden="true" />
                    {t("achievements.badge")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[9.5px] font-medium text-muted-foreground">
                    <Users className="size-3" aria-hidden="true" />
                    {t(achievement.roleKey)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-1 font-mono text-[9.5px] font-medium text-muted-foreground">
                    <Calendar className="size-3" aria-hidden="true" />
                    {achievement.year}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
                  {t(achievement.titleKey)}
                </h3>
                <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">
                  {t(achievement.descriptionKey)}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-[12px] leading-snug text-foreground/75"
                    >
                      <Sparkles className="mt-0.5 size-3 shrink-0 text-primary" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <Tag key={tag} tone="primary">
                      {tag}
                    </Tag>
                  ))}
                </div>
              </div>

              <div className="relative hidden items-center justify-center border-l border-border/70 lg:flex">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 dot-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
                />
                <div className="relative flex flex-col items-center">
                  <div className="relative flex size-32 items-center justify-center">
                    <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-primary/20" />
                    <span className="absolute inset-3 rounded-full border border-border" />
                    <span className="absolute inset-6 rounded-full bg-[radial-gradient(circle,var(--glow-primary),transparent_70%)] blur-md" />
                    <Trophy className="relative size-10 text-amber-500 drop-shadow-[0_0_18px_rgba(245,158,11,0.35)]" />
                  </div>
                  <p className="mt-4 font-mono text-[28px] font-semibold tracking-[-0.05em] text-foreground/90">
                    2026
                  </p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    DevSummit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
