"use client";

import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import type { TranslationKey } from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/language-provider";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

const options: Array<{
  value: "dark" | "light" | "system";
  icon: typeof Sun;
  labelKey: TranslationKey;
}> = [
  { value: "dark", icon: Moon, labelKey: "theme.dark" },
  { value: "light", icon: Sun, labelKey: "theme.light" },
  { value: "system", icon: Monitor, labelKey: "theme.system" },
];

export function ThemeSwitcher({
  className,
  showLabels = false,
}: {
  className?: string;
  showLabels?: boolean;
}) {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const mounted = useMounted();

  return (
    <div
      role="group"
      aria-label={t("a11y.selectTheme")}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-border bg-muted/50 p-1",
        className,
      )}
    >
      {options.map(({ value, icon: Icon, labelKey }) => {
        const active = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            title={t(labelKey)}
            aria-label={t(labelKey)}
            aria-pressed={active}
            className={cn(
              "group/theme inline-flex h-7 items-center justify-center gap-1.5 rounded-full px-2 text-[11px] font-medium transition-all duration-300",
              showLabels && "h-8 px-3",
              active
                ? "bg-card text-foreground shadow-[0_1px_8px_-2px_rgba(0,0,0,0.25)] ring-1 ring-border"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {showLabels ? <span>{t(labelKey)}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
