"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  FileText,
  FolderGit2,
  Mail,
  Terminal,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { buttonStyles } from "@/components/ui/button";
import { siteConfig, externalLinkProps } from "@/data/site";

const helpfulLinks = [
  { href: "/#projects", labelKey: "nav.projects", icon: FolderGit2 },
  { href: "/resume", labelKey: "footer.resume", icon: FileText },
  { href: "/#contact", labelKey: "nav.contact", icon: Mail },
] as const;

export function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="not-found-title"
      className="relative isolate flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-70 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent_100%)]" />
        <div className="absolute left-1/2 top-1/4 h-[32rem] w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--glow-primary),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-0 right-0 size-[22rem] rounded-full bg-[radial-gradient(circle,var(--glow-accent),transparent_65%)] blur-3xl" />
      </div>

      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[10px] text-muted-foreground backdrop-blur">
            <Terminal className="size-3 text-primary" aria-hidden="true" />
            <span>HTTP 404</span>
            <span className="size-1 rounded-full bg-destructive" aria-hidden="true" />
            <span>Route not found</span>
          </div>

          <p
            aria-hidden="true"
            className="mt-8 bg-[linear-gradient(180deg,var(--foreground)_10%,color-mix(in_oklab,var(--primary)_55%,transparent)_65%,transparent)] bg-clip-text font-mono text-[clamp(5.5rem,22vw,11rem)] font-bold leading-[0.78] tracking-[-0.09em] text-transparent"
          >
            {t("notFound.code")}
          </p>

          <h1
            id="not-found-title"
            className="mt-6 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl"
          >
            {t("notFound.title")}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
            {t("notFound.text")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className={buttonStyles({ size: "md" })}>
              <ArrowLeft aria-hidden="true" />
              {t("notFound.home")}
            </Link>
            <Link
              href="/#contact"
              className={buttonStyles({ variant: "secondary", size: "md" })}
            >
              <Mail aria-hidden="true" />
              {t("notFound.contact")}
            </Link>
          </div>

          <div className="mx-auto mt-12 max-w-lg">
            <p className="flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <Compass className="size-3.5 text-primary" aria-hidden="true" />
              {t("notFound.helpful")}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {helpfulLinks.map(({ href, labelKey, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-2.5 text-[11.5px] font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:text-foreground"
                >
                  <Icon className="size-3.5 text-primary/80" aria-hidden="true" />
                  {t(labelKey)}
                  <ArrowUpRight
                    className="ml-auto size-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
            <p className="mt-6 text-[11px] text-muted-foreground/70">
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-underline font-medium text-foreground/80"
              >
                {siteConfig.email}
              </a>
              {" · "}
              <a
                href={siteConfig.github}
                {...externalLinkProps}
                className="link-underline font-medium text-foreground/80"
              >
                GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
