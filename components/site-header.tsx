"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Mail } from "lucide-react";
import { navItems } from "@/data/nav";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/lib/i18n/language-provider";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/ui/button";
import { Brand } from "@/components/ui/brand";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = 140;
      let current = navItems[0].id;

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= offset) current = item.id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return [active, setActive] as const;
}

export function SiteHeader() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useActiveSection();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(focusTimer);
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <header
      data-site-header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "glass-strong border-b border-border shadow-[0_8px_30px_-20px_rgba(0,0,0,0.5)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label={t("a11y.mainNav")}
        className="container-page flex h-16 items-center justify-between gap-4"
      >
        <Brand
          name={siteConfig.name}
          subtitle={t("meta.jobTitle")}
          ariaLabel={t("nav.brandHome")}
        />

        <div className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200",
                  isActive
                    ? "bg-muted/80 text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                )}
              >
                {t(item.labelKey)}
                {isActive ? (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
                ) : null}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden md:inline-flex" />
          <ThemeSwitcher className="hidden md:inline-flex" />
          <a
            href={siteConfig.resumePdf}
            download="Hritik-Singh-Resume.pdf"
            className={buttonStyles({
              variant: "secondary",
              size: "sm",
              className: "hidden sm:inline-flex",
            })}
            aria-label={t("a11y.resumePdf")}
          >
            <Download aria-hidden="true" />
            <span>{t("common.downloadResume")}</span>
          </a>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t("a11y.closeMenu") : t("a11y.openMenu")}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card/70 text-foreground transition-colors hover:bg-muted xl:hidden",
            )}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div className="fixed inset-0 top-16 z-40 flex flex-col xl:hidden">
          <button
            type="button"
            aria-label={t("a11y.closeMenu")}
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 -z-10 bg-background/60 backdrop-blur-sm"
          />
          <div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label={t("a11y.mobileNav")}
            className="glass-strong max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border shadow-lift animate-fade-in"
          >
            <div className="container-page pb-8 pt-5">
              <p className="eyebrow mb-3">{t("footer.navigate")}</p>
              <div className="grid grid-cols-1 gap-1">
                {navItems.map((item, index) => {
                  const isActive = active === item.id;
                  return (
                    <a
                      key={item.id}
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors",
                        isActive
                          ? "bg-muted text-foreground"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                      )}
                    >
                      <span>{t(item.labelKey)}</span>
                      <span className="font-mono text-[10px] tabular-nums text-muted-foreground/70">
                        0{index + 1}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="my-5 hairline" />

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-muted-foreground">
                    {t("theme.label")}
                  </span>
                  <ThemeSwitcher showLabels />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-muted-foreground">
                    {t("language.label")}
                  </span>
                  <LanguageSwitcher showLabels />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={siteConfig.resumePdf}
                  download="Hritik-Singh-Resume.pdf"
                  className={buttonStyles({ size: "md" })}
                  onClick={() => setMenuOpen(false)}
                >
                  <Download aria-hidden="true" />
                  {t("common.downloadResume")}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={buttonStyles({ variant: "outline", size: "md" })}
                  onClick={() => setMenuOpen(false)}
                >
                  <Mail aria-hidden="true" />
                  {t("common.emailMeDirectly")}
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub — ${t("a11y.externalLink")}`}
                  className={buttonStyles({
                    variant: "ghost",
                    size: "icon",
                    className: "border border-border",
                  })}
                >
                  <FaGithub aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn — ${t("a11y.externalLink")}`}
                  className={buttonStyles({
                    variant: "ghost",
                    size: "icon",
                    className: "border border-border",
                  })}
                >
                  <FaLinkedin aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label={t("common.emailMeDirectly")}
                  className={buttonStyles({
                    variant: "ghost",
                    size: "icon",
                    className: "border border-border",
                  })}
                >
                  <Mail aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
