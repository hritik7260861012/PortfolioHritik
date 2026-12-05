"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CircleAlert, Home, RotateCcw } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { buttonStyles } from "@/components/ui/button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    // Surface the failure in development without spamming production consoles.
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }
  }, [error]);

  return (
    <section
      aria-labelledby="error-title"
      role="alert"
      className="relative isolate flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_55%_55%_at_50%_45%,black,transparent_100%)]" />
        <div className="absolute left-1/2 top-1/3 h-[30rem] w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--glow-primary),transparent_65%)] blur-3xl" />
      </div>

      <div className="container-page">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-destructive/25 bg-destructive/[0.07]">
            <CircleAlert className="size-7 text-destructive" aria-hidden="true" />
          </div>
          <h1
            id="error-title"
            className="mt-6 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl"
          >
            {t("notFound.title")}
          </h1>
          <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
            {t("contact.errorGeneric")}
          </p>
          {error.digest ? (
            <p className="mt-3 font-mono text-[10px] text-muted-foreground/60">
              digest: {error.digest}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className={buttonStyles({ size: "md" })}
            >
              <RotateCcw aria-hidden="true" />
              {t("common.retry")}
            </button>
            <Link
              href="/"
              className={buttonStyles({ variant: "secondary", size: "md" })}
            >
              <Home aria-hidden="true" />
              {t("notFound.home")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
