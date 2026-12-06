import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The mark is a single generated asset (`public/icon.svg`): the HS monogram by
 * default, or the owner's photo after `npm run media` runs with `assets/profile.*`.
 * Keeping one source of truth means the navbar, favicon, app icons and OG image
 * never drift apart.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex size-9 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b0c12] bg-cover bg-center shadow-[0_4px_18px_-6px_rgba(139,92,246,0.55)]",
        className,
      )}
      style={{ backgroundImage: "url(/icon.svg)" }}
      aria-hidden="true"
    />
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
