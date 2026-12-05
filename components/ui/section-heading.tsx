"use client";

import { useLanguage } from "@/lib/i18n/language-provider";
import type { TranslationKey } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrowKey: TranslationKey;
  titleKey: TranslationKey;
  subtitleKey?: TranslationKey;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  index,
  eyebrowKey,
  titleKey,
  subtitleKey,
  align = "left",
  className,
}: SectionHeadingProps) {
  const { t } = useLanguage();

  return (
    <Reveal className={cn(align === "center" && "flex justify-center", className)}>
      <div className={cn("max-w-3xl", align === "center" && "text-center")}>
        <div
          className={cn(
            "flex items-center gap-3",
            align === "center" && "justify-center",
          )}
        >
          <span className="font-mono text-[11px] font-medium tabular-nums text-primary">
            {index}
          </span>
          <span className="h-px w-8 bg-gradient-to-r from-primary/80 to-transparent" />
          <span className="eyebrow">{t(eyebrowKey)}</span>
        </div>
        <h2
          id={id}
          className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.7rem] lg:leading-[1.1]"
        >
          {t(titleKey)}
        </h2>
        {subtitleKey ? (
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {t(subtitleKey)}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
