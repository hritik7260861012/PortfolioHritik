import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0b0c12] shadow-[0_4px_18px_-6px_rgba(139,92,246,0.55)]",
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.55),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(34,211,238,0.38),transparent_55%)]" />
      <span className="relative font-mono text-[12px] font-bold tracking-[-0.06em] text-white">
        HS
      </span>
    </span>
  );
}

export function Brand({
  href = "#home",
  name,
  subtitle,
  ariaLabel,
  className,
}: {
  href?: string;
  name: string;
  subtitle: string;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("group flex items-center gap-2.5", className)}
      aria-label={ariaLabel}
    >
      <LogoMark className="transition-transform duration-300 group-hover:rotate-3" />
      <span className="flex flex-col leading-none">
        <span className="text-[13px] font-semibold tracking-[-0.01em] text-foreground">
          {name}
        </span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {subtitle}
        </span>
      </span>
    </Link>
  );
}
