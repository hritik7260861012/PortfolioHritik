import { getDictionary, defaultLocale } from "@/lib/i18n/config";

const en = getDictionary(defaultLocale);

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="container-page flex min-h-[70dvh] flex-col justify-center py-24"
    >
      <span className="sr-only">{en.a11y.loading}</span>
      <div className="mx-auto w-full max-w-3xl space-y-6" aria-hidden="true">
        <div className="h-4 w-28 animate-shimmer rounded-full bg-muted" />
        <div className="space-y-3">
          <div className="h-10 w-4/5 animate-shimmer rounded-lg bg-muted" />
          <div className="h-10 w-3/5 animate-shimmer rounded-lg bg-muted" />
        </div>
        <div className="h-4 w-full max-w-xl animate-shimmer rounded-full bg-muted" />
        <div className="h-4 w-3/4 max-w-lg animate-shimmer rounded-full bg-muted" />
        <div className="grid gap-4 pt-4 sm:grid-cols-2">
          <div className="h-40 animate-shimmer rounded-xl bg-muted" />
          <div className="h-40 animate-shimmer rounded-xl bg-muted" />
        </div>
      </div>
    </div>
  );
}
