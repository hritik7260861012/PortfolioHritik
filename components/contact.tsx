"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  Check,
  CircleCheck,
  Copy,
  Info,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { siteConfig, externalLinkProps } from "@/data/site";
import {
  CONTACT_LIMITS,
  contactErrorKeys,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact";
import { useLanguage } from "@/lib/i18n/language-provider";
import { cn, copyTextToClipboard } from "@/lib/utils";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const emptyValues: ContactValues = { name: "", email: "", subject: "", message: "" };

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const { t, number } = useLanguage();
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const copiedTimer = useRef<number | null>(null);

  const updateField = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setServerError(null);
    if (touched[field]) {
      const nextErrors = validateContact(next);
      setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
    }
  };

  const onBlur = (field: ContactField) => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    const nextErrors = validateContact(values);
    setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
  };

  const handleCopyEmail = async () => {
    const success = await copyTextToClipboard(siteConfig.email);
    setCopied(success);
    if (copiedTimer.current) window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopied(false), 2600);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const validation = validateContact(values);
    setErrors(validation);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalid = (Object.keys(validation) as ContactField[]).find(
      (field) => validation[field],
    );
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("sending");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, companyWebsite: honeypot }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fields?: ContactErrors;
      } | null;

      if (!response.ok || result?.ok !== true) {
        if (result?.fields) setErrors(result.fields);
        setServerError(
          result?.error === "not_configured"
            ? "not_configured"
            : result?.error === "rate_limited"
              ? "rate_limited"
              : "send_failed",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      setValues(emptyValues);
      setErrors({});
      setTouched({});
      window.requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setServerError("send_failed");
      setStatus("error");
    }
  };

  const errorText =
    serverError === "not_configured"
      ? t("contact.errorNotConfigured")
      : serverError === "rate_limited"
        ? t("contact.rateLimited")
        : t("contact.errorGeneric");

  const methods = [
    {
      id: "email",
      label: t("contact.emailLabel"),
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      external: false,
    },
    {
      id: "phone",
      label: t("contact.phoneLabel"),
      value: siteConfig.phone,
      href: `tel:${siteConfig.phoneHref}`,
      icon: Phone,
      external: false,
    },
    {
      id: "linkedin",
      label: t("contact.linkedinLabel"),
      value: "linkedin.com/in/hritik-singh7260",
      href: siteConfig.linkedin,
      icon: FaLinkedin,
      external: true,
    },
    {
      id: "github",
      label: t("contact.githubLabel"),
      value: "github.com/hritik7260861012",
      href: siteConfig.github,
      icon: FaGithub,
      external: true,
    },
    {
      id: "location",
      label: t("contact.locationLabel"),
      value: t("contact.location"),
      href: null,
      icon: MapPin,
      external: false,
    },
  ];

  const inputClasses = (hasError: boolean) =>
    cn(
      "w-full rounded-lg border bg-background/60 px-3.5 py-2.5 text-[13px] text-foreground shadow-sm outline-none transition-all duration-200 placeholder:text-muted-foreground/55",
      hasError
        ? "border-destructive/60 focus:border-destructive focus:ring-2 focus:ring-destructive/15"
        : "border-input focus:border-primary/60 focus:ring-2 focus:ring-primary/15",
    );

  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[30rem] bg-[radial-gradient(ellipse_at_bottom,var(--glow-primary),transparent_65%)] opacity-70"
      />
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          index="09"
          eyebrowKey="contact.eyebrow"
          titleKey="contact.title"
          subtitleKey="contact.description"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6">
          <Reveal>
            <div className="flex h-full flex-col">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-1.5 text-[10.5px] font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-emerald-500" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                {t("contact.availability")}
              </span>

              <div className="card-surface mt-4 divide-y divide-border/70 overflow-hidden rounded-xl">
                {methods.map(({ id, label, value, href, icon: Icon, external }) => (
                  <div
                    key={id}
                    className="group flex items-center gap-3 p-3.5 transition-colors hover:bg-muted/30"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary transition-colors group-hover:border-primary/25">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[9.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          {...(external ? externalLinkProps : {})}
                          className="mt-0.5 block truncate text-[12px] font-medium text-foreground transition-colors hover:text-primary"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate text-[12px] font-medium text-foreground">
                          {value}
                        </p>
                      )}
                    </div>
                    {id === "email" ? (
                      <div className="relative shrink-0">
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={t("a11y.copyEmail")}
                          title={copied ? t("a11y.emailCopied") : t("a11y.copyEmail")}
                          className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          {copied ? (
                            <Check className="size-3.5 text-emerald-500" aria-hidden="true" />
                          ) : (
                            <Copy className="size-3.5" aria-hidden="true" />
                          )}
                        </button>
                        <span
                          aria-live="polite"
                          className="pointer-events-none absolute -top-7 right-0 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-[9px] font-medium text-foreground shadow-lg transition-opacity duration-200"
                          style={{ opacity: copied ? 1 : 0 }}
                        >
                          {copied ? t("contact.copied") : ""}
                        </span>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[10.5px] leading-relaxed text-muted-foreground/80">
                {t("contact.privacyNote")}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="ring-gradient card-surface relative overflow-hidden rounded-2xl p-5 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 dot-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]"
              />

              {status === "success" ? (
                <div
                  className="relative flex min-h-[26rem] flex-col items-center justify-center py-8 text-center"
                  aria-live="polite"
                >
                  <div className="relative flex size-16 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10">
                    <span className="absolute inset-0 animate-pulse-soft rounded-full bg-emerald-500/10" />
                    <CircleCheck className="relative size-8 text-emerald-500" aria-hidden="true" />
                  </div>
                  <h3
                    ref={successRef}
                    tabIndex={-1}
                    className="mt-5 text-lg font-semibold tracking-[-0.02em] text-foreground outline-none"
                  >
                    {t("contact.successTitle")}
                  </h3>
                  <p className="mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted-foreground">
                    {t("contact.successText")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className={buttonStyles({
                      variant: "secondary",
                      size: "sm",
                      className: "mt-6",
                    })}
                  >
                    {t("contact.sendAnother")}
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                      <Send className="size-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold tracking-[-0.02em] text-foreground">
                        {t("contact.formTitle")}
                      </h3>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                        {t("contact.formSubtitle")}
                      </p>
                    </div>
                  </div>

                  <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 flex items-center gap-1 text-[11px] font-medium text-foreground"
                        >
                          {t("contact.name")}
                          <span className="text-primary" aria-hidden="true">
                            *
                          </span>
                          <span className="sr-only">({t("contact.required")})</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={CONTACT_LIMITS.nameMax}
                          value={values.name}
                          onChange={(event) => updateField("name", event.target.value)}
                          onBlur={() => onBlur("name")}
                          placeholder={t("contact.namePlaceholder")}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={inputClasses(Boolean(errors.name))}
                        />
                        {errors.name ? (
                          <p id="name-error" className="mt-1.5 text-[10px] text-destructive">
                            {t(contactErrorKeys[errors.name])}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 flex items-center gap-1 text-[11px] font-medium text-foreground"
                        >
                          {t("contact.email")}
                          <span className="text-primary" aria-hidden="true">
                            *
                          </span>
                          <span className="sr-only">({t("contact.required")})</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(event) => updateField("email", event.target.value)}
                          onBlur={() => onBlur("email")}
                          placeholder={t("contact.emailPlaceholder")}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          className={inputClasses(Boolean(errors.email))}
                        />
                        {errors.email ? (
                          <p id="email-error" className="mt-1.5 text-[10px] text-destructive">
                            {t(contactErrorKeys[errors.email])}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="subject"
                        className="mb-1.5 flex items-center gap-1 text-[11px] font-medium text-foreground"
                      >
                        {t("contact.subject")}
                        <span className="text-primary" aria-hidden="true">
                          *
                        </span>
                        <span className="sr-only">({t("contact.required")})</span>
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        maxLength={CONTACT_LIMITS.subjectMax}
                        value={values.subject}
                        onChange={(event) => updateField("subject", event.target.value)}
                        onBlur={() => onBlur("subject")}
                        placeholder={t("contact.subjectPlaceholder")}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? "subject-error" : undefined}
                        className={inputClasses(Boolean(errors.subject))}
                      />
                      {errors.subject ? (
                        <p id="subject-error" className="mt-1.5 text-[10px] text-destructive">
                          {t(contactErrorKeys[errors.subject])}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-4">
                      <div className="mb-1.5 flex items-center justify-between gap-3">
                        <label
                          htmlFor="message"
                          className="flex items-center gap-1 text-[11px] font-medium text-foreground"
                        >
                          {t("contact.message")}
                          <span className="text-primary" aria-hidden="true">
                            *
                          </span>
                          <span className="sr-only">({t("contact.required")})</span>
                        </label>
                        <span className="font-mono text-[9px] text-muted-foreground/60">
                          {number(values.message.length)} / 5000
                        </span>
                      </div>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        maxLength={CONTACT_LIMITS.messageMax}
                        value={values.message}
                        onChange={(event) => updateField("message", event.target.value)}
                        onBlur={() => onBlur("message")}
                        placeholder={t("contact.messagePlaceholder")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={cn(inputClasses(Boolean(errors.message)), "resize-y")}
                      />
                      {errors.message ? (
                        <p id="message-error" className="mt-1.5 text-[10px] text-destructive">
                          {t(contactErrorKeys[errors.message])}
                        </p>
                      ) : null}
                    </div>

                    <div className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="companyWebsite">Company website</label>
                      <input
                        id="companyWebsite"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(event) => setHoneypot(event.target.value)}
                      />
                    </div>

                    {status === "error" ? (
                      <div
                        role="alert"
                        className="mt-4 flex items-start gap-2.5 rounded-lg border border-destructive/25 bg-destructive/[0.06] p-3"
                      >
                        <Info className="mt-0.5 size-3.5 shrink-0 text-destructive" aria-hidden="true" />
                        <div>
                          <p className="text-[11px] font-semibold text-foreground">
                            {t("contact.errorTitle")}
                          </p>
                          <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted-foreground">
                            {errorText}{" "}
                            <a
                              href={`mailto:${siteConfig.email}`}
                              className="font-medium text-primary underline underline-offset-2"
                            >
                              {t("contact.emailLabel").toLowerCase()}
                            </a>
                          </p>
                        </div>
                      </div>
                    ) : null}

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className={buttonStyles({
                          size: "md",
                          className: "w-full sm:w-auto",
                        })}
                      >
                        {status === "sending" ? (
                          <LoaderCircle className="animate-spin" aria-hidden="true" />
                        ) : (
                          <Send aria-hidden="true" />
                        )}
                        {status === "sending"
                          ? t("common.sending")
                          : t("common.sendMessage")}
                      </button>
                      <span className="text-[10px] text-muted-foreground/70">
                        {t("contact.privacyNote")}
                      </span>
                    </div>
                  </form>

                  <div className="mt-5 flex items-center gap-3 border-t border-border/70 pt-4">
                    <span className="h-px flex-1 bg-border/60" aria-hidden="true" />
                    <span className="text-[9px] uppercase tracking-[0.15em] text-muted-foreground/60">
                      {t("common.or")}
                    </span>
                    <span className="h-px flex-1 bg-border/60" aria-hidden="true" />
                  </div>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    {t("common.emailMeDirectly")}
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
