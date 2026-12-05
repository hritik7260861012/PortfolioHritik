"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { navItems } from "@/data/nav";
import { siteConfig, externalLinkProps } from "@/data/site";
import { useLanguage } from "@/lib/i18n/language-provider";
import { LogoMark } from "@/components/ui/brand";

export function Footer() {
  const { t } = useLanguage();
  // Static value keeps the prerendered shell deterministic under Cache Components.
  const year = 2026;

  return (
    <footer className="relative overflow-hidden border-t border-border/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--primary)_50%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80 bg-[radial-gradient(ellipse_at_bottom,var(--glow-accent),transparent_65%)] opacity-50"
      />

      <div className="container-page relative pb-8 pt-12 sm:pt-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <Link
              href="/#home"
              className="flex w-fit items-center gap-2.5"
              aria-label={t("nav.brandHome")}
            >
              <LogoMark />
              <span className="flex flex-col leading-none">
                <span className="text-sm font-semibold tracking-[-0.01em] text-foreground">
                  Hritik Singh
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {t("meta.jobTitle")}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[12px] leading-relaxed text-muted-foreground">
              {t("footer.tagline")}
            </p>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={siteConfig.github}
                {...externalLinkProps}
                aria-label={`GitHub — ${t("a11y.externalLink")}`}
                className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:text-foreground"
              >
                <FaGithub className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.linkedin}
                {...externalLinkProps}
                aria-label={`LinkedIn — ${t("a11y.externalLink")}`}
                className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:text-foreground"
              >
                <FaLinkedin className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={t("common.emailMeDirectly")}
                className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:text-foreground"
              >
                <Mail className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label={t("footer.quickLinks")}>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {t("footer.navigate")}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {t("footer.elsewhere")}
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="flex items-center gap-2 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.resumePage}
                  className="flex items-center gap-2 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                  {t("footer.resume")}
                </a>
              </li>
              <li className="flex items-center gap-2 text-[12px] text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                {t("contact.location")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] text-muted-foreground">
            © {year} Hritik Singh. {t("footer.rights")}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10.5px] text-muted-foreground/70">
            <span>{t("footer.builtWith")}</span>
            <span className="hidden h-3 w-px bg-border sm:block" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              {t("footer.status")}
            </span>
            <span className="hidden h-3 w-px bg-border sm:block" aria-hidden="true" />
            <span>{t("footer.madeIn")}</span>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-8 select-none bg-[linear-gradient(180deg,color-mix(in_oklab,var(--foreground)_10%,transparent),transparent)] bg-clip-text text-center text-[16vw] font-semibold leading-[0.8] tracking-[-0.07em] text-transparent md:text-[12rem]"
        >
          Hritik
        </p>
      </div>
    </footer>
  );
}
