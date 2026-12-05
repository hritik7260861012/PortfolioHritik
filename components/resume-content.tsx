"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { siteConfig } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { certifications, achievement } from "@/data/certifications";
import { useLanguage } from "@/lib/i18n/language-provider";
import { buttonStyles } from "@/components/ui/button";

function SectionTitle({
  children,
  id,
}: {
  children: ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <h2
        id={id}
        className="shrink-0 text-[11px] font-bold uppercase tracking-[0.16em] text-primary print:text-[10pt] print:text-[#4c1d95]"
      >
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--primary)_45%,transparent),var(--border),transparent)] print:bg-[#dddddd]"
      />
    </div>
  );
}

export function ResumeContent() {
  const { t, tList, dictionary } = useLanguage();

  const contactItems = [
    {
      icon: Mail,
      label: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: Phone,
      label: siteConfig.phone,
      href: `tel:${siteConfig.phoneHref}`,
    },
    {
      icon: MapPin,
      label: t("education.location"),
      href: null,
    },
    {
      icon: FaLinkedin,
      label: siteConfig.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      href: siteConfig.linkedin,
    },
    {
      icon: FaGithub,
      label: siteConfig.github.replace(/^https?:\/\//, ""),
      href: siteConfig.github,
    },
  ];

  return (
    <div className="relative pb-16 pt-24 print:pb-0 print:pt-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,var(--glow-primary),transparent_65%)] opacity-70 print:hidden"
      />

      <div className="container-page">
        <div className="no-print mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            {t("resumePage.back")}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={siteConfig.resumePdf}
              download="Hritik-Singh-Resume.pdf"
              className={buttonStyles({ variant: "secondary", size: "sm" })}
            >
              <Download aria-hidden="true" />
              {t("resumePage.download")}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className={buttonStyles({ size: "sm" })}
            >
              <Printer aria-hidden="true" />
              {t("resumePage.print")}
            </button>
          </div>
        </div>

        <article className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-10 print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
          <header className="print-avoid-break">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold tracking-[-0.035em] text-foreground print:text-[24pt] print:text-black">
                  {siteConfig.name}
                </h1>
                <p className="mt-1.5 text-[14px] font-medium text-primary print:text-[11pt] print:text-[#4c1d95]">
                  {t("meta.jobTitle")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-muted-foreground print:text-[8.5pt] print:text-[#444444]">
                {contactItems.map(({ icon: Icon, label, href }) => (
                  <span key={label} className="inline-flex items-center gap-1.5">
                    <Icon className="size-3 shrink-0 print:hidden" aria-hidden="true" />
                    {href ? (
                      <a
                        href={href}
                        className="transition-colors hover:text-foreground print:text-[#444444]"
                      >
                        {label}
                      </a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 h-px w-full bg-[linear-gradient(90deg,var(--primary),var(--accent),transparent)] print:bg-[#4c1d95]" />
          </header>

          <section aria-labelledby="resume-summary" className="mt-6">
            <SectionTitle id="resume-summary">
              {t("resumePage.summaryTitle")}
            </SectionTitle>
            <p className="text-[12.5px] leading-relaxed text-muted-foreground print:text-[10pt] print:text-[#333333]">
              {dictionary.hero.description}
            </p>
          </section>

          <section aria-labelledby="resume-skills" className="mt-6">
            <SectionTitle id="resume-skills">
              {t("resumePage.skillsTitle")}
            </SectionTitle>
            <dl className="grid grid-cols-1 gap-2.5">
              {skillCategories.map((category) => (
                <div
                  key={category.id}
                  className="grid grid-cols-1 gap-1 sm:grid-cols-[9.5rem_1fr] sm:items-baseline"
                >
                  <dt className="text-[11px] font-semibold text-foreground print:text-[9pt] print:text-black">
                    {t(category.nameKey)}
                  </dt>
                  <dd className="text-[11.5px] leading-relaxed text-muted-foreground print:text-[9.5pt] print:text-[#333333]">
                    {category.skills.map((skill) => skill.name).join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="resume-experience" className="mt-6">
            <SectionTitle id="resume-experience">
              {t("resumePage.experienceTitle")}
            </SectionTitle>
            <div className="space-y-4">
              {experiences.map((experience) => (
                <div key={experience.id} className="print-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="text-[12.5px] font-semibold text-foreground print:text-[10pt] print:text-black">
                      {t(experience.roleKey)} ·{" "}
                      <span className="font-medium text-primary print:text-[#4c1d95]">
                        {experience.company}
                      </span>
                    </h3>
                    <span className="font-mono text-[9.5px] text-muted-foreground print:text-[8pt] print:text-[#555555]">
                      {t(experience.periodKey)} · {t(experience.typeKey)}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1">
                    {tList(experience.bulletsKey).map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-[11.5px] leading-snug text-muted-foreground print:text-[9.5pt] print:text-[#333333]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[6px] size-1 shrink-0 rounded-full bg-primary print:bg-[#4c1d95]"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {tList(experience.tagsKey).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-muted/50 px-1.5 py-0.5 text-[8.5px] font-medium text-muted-foreground print:border-[#dddddd] print:bg-white print:text-[#555555]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="resume-projects"
            className="mt-6 print-break-before print:pt-2"
          >
            <SectionTitle id="resume-projects">
              {t("resumePage.projectsTitle")}
            </SectionTitle>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="print-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="text-[12.5px] font-semibold text-foreground print:text-[10pt] print:text-black">
                      {project.title}
                      <span className="font-normal text-muted-foreground print:text-[#444444]">
                        {" "}
                        — {t(project.taglineKey)}
                      </span>
                    </h3>
                    <span className="flex items-center gap-2 text-[9px] text-muted-foreground print:hidden">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-primary"
                      >
                        Live <ExternalLink className="size-2.5" aria-hidden="true" />
                      </a>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-primary"
                      >
                        Code <ExternalLink className="size-2.5" aria-hidden="true" />
                      </a>
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-snug text-muted-foreground print:text-[9.5pt] print:text-[#333333]">
                    {t(project.descriptionKey)}
                  </p>
                  <ul className="mt-1.5 space-y-0.5">
                    {tList(project.featuresKey)
                      .slice(0, 4)
                      .map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-[11px] leading-snug text-muted-foreground print:text-[9pt] print:text-[#333333]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[6px] size-1 shrink-0 rounded-full bg-primary print:bg-[#4c1d95]"
                          />
                          {feature}
                        </li>
                      ))}
                  </ul>
                  <p className="mt-1.5 font-mono text-[9px] text-muted-foreground/80 print:text-[8pt] print:text-[#555555]">
                    {project.tags.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="resume-education" className="mt-6">
            <SectionTitle id="resume-education">
              {t("resumePage.educationTitle")}
            </SectionTitle>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <div>
                <h3 className="text-[12.5px] font-semibold text-foreground print:text-[10pt] print:text-black">
                  {t("education.university")}
                </h3>
                <p className="mt-0.5 text-[11px] text-muted-foreground print:text-[9pt] print:text-[#333333]">
                  {t("education.degree")} · {t("education.field")}
                </p>
              </div>
              <span className="font-mono text-[9.5px] text-muted-foreground print:text-[8pt] print:text-[#555555]">
                {t("education.period")} · {t("education.location")}
              </span>
            </div>
          </section>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section aria-labelledby="resume-certifications">
              <SectionTitle id="resume-certifications">
                {t("resumePage.certificationsTitle")}
              </SectionTitle>
              <ul className="space-y-1.5">
                {certifications.map((certification) => (
                  <li
                    key={certification.id}
                    className="text-[11px] leading-snug text-muted-foreground print:text-[9pt] print:text-[#333333]"
                  >
                    <span className="font-medium text-foreground print:text-black">
                      {t(certification.titleKey)}
                    </span>
                    <span className="text-muted-foreground/80 print:text-[#555555]">
                      {" "}
                      — {certification.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="resume-languages">
              <SectionTitle id="resume-languages">
                {t("resumePage.languagesTitle")}
              </SectionTitle>
              <ul className="space-y-1.5 text-[11px] leading-snug text-muted-foreground print:text-[9pt] print:text-[#333333]">
                <li>{t("resumePage.englishLevel")}</li>
                <li>{t("resumePage.hindiLevel")}</li>
              </ul>

              <div className="mt-5">
                <SectionTitle id="resume-achievements">
                  {t("resumePage.achievementsTitle")}
                </SectionTitle>
                <p className="text-[11px] font-medium text-foreground print:text-[9pt] print:text-black">
                  {t(achievement.titleKey)} · {t(achievement.roleKey)} ·{" "}
                  {achievement.year}
                </p>
                <p className="mt-1 text-[10.5px] leading-snug text-muted-foreground print:text-[8.5pt] print:text-[#333333]">
                  {t(achievement.descriptionKey)}
                </p>
              </div>
            </section>
          </div>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 text-[9.5px] text-muted-foreground print:mt-5 print:border-[#dddddd] print:text-[8pt] print:text-[#555555]">
            <span>{t("resumePage.updated")}</span>
            <span className="font-mono">{siteConfig.email}</span>
          </footer>
        </article>

        <p className="no-print mx-auto mt-4 max-w-3xl text-center text-[10.5px] text-muted-foreground/70">
          {t("resumePage.note")}
        </p>
      </div>
    </div>
  );
}
