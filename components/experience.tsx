"use client";

import {
  Briefcase,
  Calendar,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { experiences } from "@/data/experience";
import { useLanguage } from "@/lib/i18n/language-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";

export function Experience() {
  const { t, tList } = useLanguage();
  const focusAreas = tList("education.focus");

  return (
    <section id="experience" aria-labelledby="experience-title" className="section relative">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          index="04"
          eyebrowKey="experience.eyebrow"
          titleKey="experience.title"
          subtitleKey="experience.subtitle"
        />

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[15px] top-4 w-px bg-[linear-gradient(180deg,color-mix(in_oklab,var(--primary)_55%,transparent),color-mix(in_oklab,var(--accent)_35%,transparent),transparent)] sm:left-[19px]"
          />

          <div className="space-y-5 sm:space-y-6">
            {experiences.map((experience, index) => {
              const bullets = tList(experience.bulletsKey);
              const tags = tList(experience.tagsKey);
              return (
                <Reveal key={experience.id} delay={index * 0.08}>
                  <div className="relative pl-10 sm:pl-16">
                    <div
                      className="absolute left-0 top-5 flex size-8 items-center justify-center rounded-full border border-white/10 text-[10px] font-bold text-white shadow-[0_0_0_5px_var(--background)] sm:size-10 sm:text-xs"
                      style={{
                        background: `linear-gradient(135deg, ${experience.accent}, color-mix(in oklab, ${experience.accent} 45%, #22d3ee))`,
                      }}
                      aria-hidden="true"
                    >
                      {experience.companyShort}
                    </div>

                    <article className="card-surface hover-lift overflow-hidden rounded-xl p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-semibold tracking-[-0.02em] text-foreground sm:text-[1.05rem]">
                              {t(experience.roleKey)}
                            </h3>
                            <Tag tone="primary">{t(experience.typeKey)}</Tag>
                          </div>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted-foreground">
                            <span className="flex items-center gap-1.5 font-medium text-foreground/80">
                              <Briefcase className="size-3.5 text-primary/80" aria-hidden="true" />
                              {experience.company}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Calendar className="size-3.5" aria-hidden="true" />
                              {t(experience.periodKey)}
                            </span>
                          </div>
                        </div>
                        <span className="rounded-md border border-border bg-muted/50 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
                          {experience.id === "zetheta" ? "2026" : "2024"}
                        </span>
                      </div>

                      <div className="my-4 hairline" />

                      <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {t("experience.responsibilities")}
                      </p>
                      <ul className="space-y-1.5">
                        {bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-[12.5px] leading-relaxed text-muted-foreground"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[7px] size-1 shrink-0 rounded-full"
                              style={{ backgroundColor: experience.accent }}
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div id="education" className="mt-16 scroll-mt-28 sm:mt-20">
          <SectionHeading
            id="education-title"
            index="05"
            eyebrowKey="education.eyebrow"
            titleKey="education.title"
            subtitleKey="education.subtitle"
          />

          <Reveal delay={0.05}>
            <div className="ring-gradient card-surface relative mt-8 overflow-hidden rounded-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--glow-primary),transparent_55%)] opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
              />

              <div className="relative grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:gap-8">
                <div className="flex items-start gap-4 md:flex-col md:items-center">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#0b0c12] shadow-[0_12px_35px_-14px_rgba(139,92,246,0.6)]">
                    <span className="bg-[linear-gradient(120deg,#c4b5fd,#22d3ee)] bg-clip-text font-mono text-lg font-bold tracking-[-0.06em] text-transparent">
                      JU
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/[0.07] px-2.5 py-1 text-[9.5px] font-medium text-accent dark:text-cyan-300 md:mt-1">
                    <span className="size-1.5 animate-pulse-soft rounded-full bg-accent" />
                    {t("education.status")}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
                        {t("education.university")}
                      </h3>
                      <p className="mt-1 text-[13px] font-medium text-primary">
                        {t("education.degree")} · {t("education.field")}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1.5 font-mono text-[10px] text-muted-foreground">
                      <Calendar className="size-3" aria-hidden="true" />
                      {t("education.period")}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {t("education.location")}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <GraduationCap className="size-3.5" aria-hidden="true" />
                      {t("education.degree")}
                    </span>
                  </div>

                  <div className="my-4 hairline" />

                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      <Sparkles className="size-3 text-primary" aria-hidden="true" />
                      {t("education.focusTitle")}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-md border border-border bg-background/60 px-2.5 py-1 text-[11px] font-medium text-foreground/80"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
