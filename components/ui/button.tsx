import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium tracking-[-0.01em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-55 [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-button-gradient text-white shadow-[0_10px_34px_-14px_var(--glow-primary)] ring-1 ring-white/10 hover:brightness-110 hover:shadow-[0_14px_44px_-14px_var(--glow-primary)]",
  secondary:
    "border border-border bg-card text-foreground shadow-soft hover:border-border-strong hover:bg-muted",
  outline:
    "border border-border-strong bg-transparent text-foreground hover:bg-muted hover:border-border-strong",
  ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
  link: "h-auto rounded-none p-0 text-primary underline-offset-4 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs [&_svg]:size-3.5",
  md: "h-11 px-5 text-sm [&_svg]:size-4",
  lg: "h-12 px-6 text-sm [&_svg]:size-4",
  icon: "size-10 [&_svg]:size-4",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(base, variants[variant], sizes[size], className);
}
