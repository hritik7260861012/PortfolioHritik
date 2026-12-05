"use client";

import { Award, BadgeCheck, ExternalLink, Info } from "lucide-react";
import { certifications } from "@/data/certifications";
import { externalLinkProps } from "@/data/site";
import { useLanguage } from "@/lib/i18n/language-provider";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Certifications() {
  const { t } = useLanguage();

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="section relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-96 bg-[radial-gradient(ellipse_at_center,var(--glow-accent),transparent_65%)] opacity-40"
      />
      <div className="container-page">
        <SectionHeading
          id="certifications-title"
          index="06"
          eyebrowKey="certifications.eyebrow"
          titleKey="certifications.title"
          subtitleKey="certifications.subtitle"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {certifications.map((certification, index) => (
            <Reveal
              key={certification.id}
              delay={index * 0.05}
              className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <article className="group card-surface hover-lift relative flex h-full flex-col overflow-hidden rounded-xl p-5">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px opacity-70"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${certification.accent}, transparent)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ backgroundColor: certification.accent, opacity: 0.1 }}
                />

                <div className="relative flex items-center justify-between gap-3">
                  <span
                    className="flex size-9 items-center justify-center rounded-lg border text-[10px] font-bold tracking-tight"
                    style={{
                      color: `color-mix(in oklab, ${certification.accent} 80%, var(--foreground))`,
                      borderColor: `color-mix(in oklab, ${certification.accent} 25%, var(--border))`,
                      backgroundColor: `color-mix(in oklab, ${certification.accent} 9%, transparent)`,
                    }}
                  >
                    {certification.issuerShort}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    <Award className="size-3" aria-hidden="true" />
                    {t("common.certificate")}
                  </span>
                </div>

                <h3 className="relative mt-4 text-[13.5px] font-semibold leading-snug tracking-[-0.01em] text-foreground">
                  {t(certification.titleKey)}
                </h3>
                <p className="relative mt-1.5 text-[11px] text-muted-foreground">
                  {certification.issuer}
                </p>

                <div className="relative mt-auto pt-4">
                  {certification.url ? (
                    <a
                      href={certification.url}
                      {...externalLinkProps}
                      className={buttonStyles({
                        variant: "ghost",
                        size: "sm",
                        className: "h-8 gap-1.5 px-0 text-[11px] text-primary hover:bg-transparent",
                      })}
                    >
                      {t("certifications.verify")}
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] text-muted-foreground/70">
                      <BadgeCheck className="size-3.5" aria-hidden="true" />
                      {t("a11y.certificateOnFile")}
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 flex items-center gap-2 text-[11px] text-muted-foreground/80">
            <Info className="size-3.5 shrink-0 text-primary/80" aria-hidden="true" />
            {t("certifications.note")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
