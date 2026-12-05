"use client";

import { Languages } from "lucide-react";
import { localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/language-provider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  className,
  showLabels = false,
}: {
  className?: string;
  showLabels?: boolean;
}) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("a11y.selectLanguage")}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-border bg-muted/50 p-1",
        className,
      )}
    >
      {showLabels ? (
        <Languages
          className="ml-1.5 mr-0.5 size-3.5 text-muted-foreground"
          aria-hidden="true"
        />
      ) : null}
      {locales.map((code: Locale) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            lang={localeMeta[code].htmlLang}
            onClick={() => setLocale(code)}
            aria-label={
              code === "en" ? t("a11y.switchToEnglish") : t("a11y.switchToHindi")
            }
            aria-pressed={active}
            title={localeMeta[code].label}
            className={cn(
              "inline-flex h-7 min-w-8 items-center justify-center rounded-full px-2 text-[11px] font-semibold tracking-wide transition-all duration-300",
              showLabels && "h-8 gap-1.5 px-3",
              active
                ? "bg-card text-foreground shadow-[0_1px_8px_-2px_rgba(0,0,0,0.25)] ring-1 ring-border"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {localeMeta[code].short}
            {showLabels ? (
              <span className="text-[11px] font-medium">
                {localeMeta[code].label}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
