import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Tag({
  children,
  className,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "primary" | "accent" | "success";
}) {
  const tones = {
    default: "border-border bg-muted/60 text-muted-foreground",
    primary:
      "border-primary/20 bg-primary/10 text-primary dark:text-violet-300",
    accent: "border-accent/20 bg-accent/10 text-accent dark:text-cyan-300",
    success:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-[-0.01em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
