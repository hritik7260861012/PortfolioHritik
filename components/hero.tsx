"use client";

import { ArrowDown, ArrowUpRight, CodeXml, Download, GraduationCap, Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { siteConfig, externalLinkProps } from "@/data/site";
import { useLanguage } from "@/lib/i18n/language-provider";
import { buttonStyles } from "@/components/ui/button";
import { HeroCodeWindow } from "@/components/hero-code-window";

export function Hero() {
  const { t } = useLanguage();

  const socials = [
    { label: "GitHub", href: siteConfig.github, icon: FaGithub, external: true },
    {
      label: "LinkedIn",
      href: siteConfig.linkedin,
      icon: FaLinkedin,
      external: true,
    },
    { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail, external: false },
  ];

  const facts = [
    { icon: GraduationCap, label: t("hero.facts.degree") },
    { icon: CodeXml, label: t("hero.facts.role") },
    { icon: MapPin, label: t("hero.facts.location") },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-80 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent_100%)]" />
        <div className="absolute -top-56 left-1/2 h-[38rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--glow-primary),transparent_65%)] blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,var(--glow-accent),transparent_65%)] blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 xl:gap-16">
          <div className="min-w-0 max-w-2xl">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-3 py-1.5 text-[11px] font-medium text-emerald-700 shadow-[0_0_24px_-12px_rgba(16,185,129,0.6)] dark:text-emerald-300">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-emerald-500" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                {t("hero.badge")}
              </span>
            </div>

            <h1
              id="hero-title"
              className="hero-title mt-6 font-semibold text-foreground animate-fade-up delay-100"
            >
              <span className="hero-greeting block font-medium tracking-[-0.02em] text-muted-foreground">
                {t("hero.greeting")}{" "}
                <span className="font-semibold text-foreground">{t("hero.name")}</span>
              </span>
              <span className="mt-3 block">
                {t("hero.headlineTop")}{" "}
                <span className="text-gradient-animate">{t("hero.headlineBottom")}</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-muted-foreground animate-fade-up delay-200 sm:text-base">
              {t("hero.description")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up delay-300">
              <a href="#projects" className={buttonStyles({ size: "md" })}>
                {t("common.viewProjects")}
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                href={siteConfig.resumePdf}
                download="Hritik-Singh-Resume.pdf"
                className={buttonStyles({ variant: "secondary", size: "md" })}
              >
                <Download aria-hidden="true" />
                {t("common.downloadResume")}
              </a>
              <a
                href="#contact"
                className={buttonStyles({ variant: "ghost", size: "md" })}
              >
                <Send aria-hidden="true" />
                {t("common.letsConnect")}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 animate-fade-up delay-500">
              <div className="flex items-center gap-1">
                {socials.map(({ label, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    {...(external ? externalLinkProps : {})}
                    aria-label={`${label}${external ? ` — ${t("a11y.externalLink")}` : ""}`}
                    title={label}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground"
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <MapPin className="size-3" aria-hidden="true" />
                {t("hero.location")}
              </span>
            </div>

            <dl className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/70 pt-5">
              {facts.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon className="size-3.5 text-primary/80" aria-hidden="true" />
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-[11px] font-medium text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative min-w-0 animate-fade-in delay-200">
            <div
              aria-hidden="true"
              className="absolute -inset-x-10 top-1/2 -z-10 h-56 -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,transparent,var(--glow-primary),transparent)] blur-2xl"
            />
            <HeroCodeWindow
              terminalText={t("hero.code.terminal")}
              statusText={t("hero.code.status")}
            />
          </div>
        </div>

        <div className="mt-14 hidden justify-center lg:flex">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground/70 transition-colors hover:text-foreground"
          >
            <span>{t("hero.scrollHint")}</span>
            <span className="inline-flex size-6 items-center justify-center rounded-full border border-border transition-transform duration-300 group-hover:translate-y-0.5">
              <ArrowDown className="size-3" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
