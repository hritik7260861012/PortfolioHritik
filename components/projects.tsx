"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projectFilters, projects, type ProjectCategory } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/lib/i18n/language-provider";
import { cn } from "@/lib/utils";
import { externalLinkProps } from "@/data/site";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { ProjectPreview } from "@/components/project-preview";

type Filter = "all" | ProjectCategory;

export function Projects() {
  const { t, tList, dictionary } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section relative">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrowKey="projects.eyebrow"
          titleKey="projects.title"
          subtitleKey="projects.subtitle"
        />

        <Reveal delay={0.05}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label={t("a11y.filterProjects")}
              className="flex flex-wrap items-center gap-2"
            >
              {projectFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={filter === item.id}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition-all duration-300",
                    filter === item.id
                      ? "border-primary/35 bg-primary/10 text-foreground"
                      : "border-border bg-card/50 text-muted-foreground hover:border-border-strong hover:text-foreground",
                  )}
                >
                  {t(item.labelKey)}
                </button>
              ))}
            </div>
            <span className="ml-auto hidden font-mono text-[10px] tabular-nums text-muted-foreground/60 sm:block">
              {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </Reveal>

        <div key={filter} className="mt-7 space-y-6 animate-fade-in">
          {visible.map((project, index) => {
            const features = tList(project.featuresKey);
            return (
              <Reveal key={project.id} delay={index * 0.08}>
                <article className="group card-surface relative overflow-hidden rounded-2xl">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(700px circle at 20% 0%, ${project.accent}12, transparent 55%)`,
                    }}
                  />
                  <div className="relative grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr]">
                    <div
                      className={cn(
                        "relative overflow-hidden border-b border-border/70 p-4 sm:p-6 lg:border-b-0",
                        index % 2 === 0 ? "lg:border-r" : "lg:order-2 lg:border-l",
                      )}
                      style={{
                        background: `linear-gradient(145deg, ${project.accent}10, transparent 45%, ${project.accentSecondary}0c)`,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
                      />
                      <div
                        role="img"
                        aria-label={t("a11y.projectPreview", { project: project.title })}
                        className="relative"
                      >
                        <ProjectPreview id={project.id} />
                      </div>
                      <p className="relative mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground/70">
                        <Info className="size-3 shrink-0" aria-hidden="true" />
                        {t("projects.mockupNote")}
                      </p>
                    </div>

                    <div className="relative flex flex-col p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                            <span
                              className="size-1.5 rounded-full"
                              style={{ backgroundColor: project.accent }}
                            />
                            {dictionary.projects.filters[project.category]}
                          </span>
                          <span className="hidden text-[10px] text-muted-foreground/50 sm:inline">
                            ·
                          </span>
                          <span className="hidden text-[10px] font-medium text-muted-foreground/70 sm:inline">
                            {t("common.mockupBadge")}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] tabular-nums text-muted-foreground/50">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-[13px] font-medium text-primary">
                        {t(project.taglineKey)}
                      </p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                        {t(project.descriptionKey)}
                      </p>

                      <div className="mt-5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {t("projects.featuresLabel")}
                        </p>
                        <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                          {features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-[11.5px] leading-snug text-foreground/75"
                            >
                              <Check
                                className="mt-0.5 size-3 shrink-0"
                                style={{ color: project.accent }}
                                aria-hidden="true"
                              />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {t("projects.stackLabel")}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <Tag key={tag}>{tag}</Tag>
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                        <a
                          href={project.liveUrl}
                          {...externalLinkProps}
                          className={buttonStyles({ size: "sm" })}
                        >
                          {t("common.liveDemo")}
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                        <a
                          href={project.repoUrl}
                          {...externalLinkProps}
                          className={buttonStyles({ variant: "secondary", size: "sm" })}
                        >
                          <FaGithub aria-hidden="true" />
                          {t("common.sourceCode")}
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="ring-gradient card-surface mt-6 rounded-2xl p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground">
                  <FaGithub className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-foreground">
                    {t("projects.more.title")}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-[12.5px] leading-relaxed text-muted-foreground">
                    {t("projects.more.text")}
                  </p>
                </div>
              </div>
              <a
                href={siteConfig.github}
                {...externalLinkProps}
                className={buttonStyles({
                  variant: "secondary",
                  size: "sm",
                  className: "shrink-0",
                })}
              >
                {t("projects.more.cta")}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
