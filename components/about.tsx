"use client";

import {
  BookOpen,
  GraduationCap,
  Layers,
  MapPin,
  Puzzle,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const cardIcons = [GraduationCap, Layers, Puzzle, BookOpen] as const;

const cardKeys = [
  { title: "about.cards.education.title", description: "about.cards.education.description" },
  {
    title: "about.cards.fullstack.title",
    description: "about.cards.fullstack.description",
  },
  {
    title: "about.cards.problemSolving.title",
    description: "about.cards.problemSolving.description",
  },
  { title: "about.cards.learning.title", description: "about.cards.learning.description" },
] as const;

export function About() {
  const { t, tList } = useLanguage();
  const paragraphs = tList("about.paragraphs");
  const focusAreas = tList("about.profile.focus");

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrowKey="about.eyebrow"
          titleKey="about.title"
          subtitleKey="about.subtitle"
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <div className="space-y-4 text-[15px] leading-[1.85] text-muted-foreground sm:text-base">
              {paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.06}>
                  <p className={index === 0 ? "text-foreground/90" : undefined}>
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {cardKeys.map(({ title, description }, index) => {
                const Icon = cardIcons[index];
                return (
                  <Reveal key={title} delay={0.05 * index}>
                    <div className="group card-surface hover-lift h-full rounded-xl p-4">
                      <div className="flex size-9 items-center justify-center rounded-lg border border-primary/15 bg-primary/[0.07] text-primary transition-colors duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3.5 text-[13px] font-semibold tracking-[-0.01em] text-foreground">
                        {t(title)}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
                        {t(description)}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={0.12} className="lg:sticky lg:top-28 lg:self-start">
            <div className="ring-gradient card-surface relative overflow-hidden rounded-2xl p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 dot-pattern opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(circle,var(--glow-primary),transparent_70%)] blur-2xl"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c12] shadow-[0_10px_30px_-12px_rgba(139,92,246,0.6)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.55),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(34,211,238,0.4),transparent_55%)]" />
                    <span className="relative font-mono text-lg font-bold tracking-[-0.06em] text-white">
                      HS
                    </span>
                  </div>
                  <div>
                    <p className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                      Hritik Singh
                    </p>
                    <p className="mt-1 text-[12px] text-muted-foreground">
                      {t("hero.facts.role")}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2 py-1 text-[9px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="size-1.5 animate-pulse-soft rounded-full bg-emerald-500" />
                  {t("common.availableForWork")}
                </span>
              </div>

              <div className="relative my-5 hairline" />

              <div>
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  <Sparkles className="size-3 text-primary" aria-hidden="true" />
                  {t("about.profile.focusLabel")}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-border bg-muted/50 px-2 py-1 text-[10.5px] font-medium text-foreground/80"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-5 rounded-xl border border-border bg-background/50 p-3.5">
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  <GraduationCap className="size-3.5 text-primary" aria-hidden="true" />
                  {t("about.profile.educationLabel")}
                </div>
                <p className="mt-2 text-[12.5px] font-medium text-foreground">
                  {t("education.university")}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {t("about.profile.educationValue")}
                </p>
              </div>

              <div className="relative mt-4 grid grid-cols-2 gap-3 text-[11px]">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0 text-primary/80" aria-hidden="true" />
                  <span>{t("about.profile.location")}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{t("common.openTo")}</span>
                </div>
              </div>

              <div className="relative mt-5 flex items-center justify-between border-t border-border/70 pt-4 font-mono text-[10px] text-muted-foreground/70">
                <span>~/hritik</span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-emerald-500" />
                  B.Tech CSE
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
