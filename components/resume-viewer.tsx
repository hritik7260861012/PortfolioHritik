"use client";

import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/lib/i18n/language-provider";
import { buttonStyles } from "@/components/ui/button";

export function ResumeViewer() {
  const { t } = useLanguage();

  return (
    <div className="container-page pb-16 pt-24 sm:pt-28">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className={buttonStyles({
              variant: "ghost",
              size: "sm",
              className: "px-2",
            })}
          >
            <ArrowLeft aria-hidden="true" />
            {t("resumePage.back")}
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={siteConfig.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ variant: "secondary", size: "sm" })}
            >
              <ExternalLink aria-hidden="true" />
              {t("resumePage.open")}
            </a>
            <a
              href={siteConfig.resumePdf}
              download="Hritik-Singh-Resume.pdf"
              className={buttonStyles({ size: "sm" })}
            >
              <Download aria-hidden="true" />
              {t("resumePage.download")}
            </a>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-muted/30 shadow-lift">
          <object
            data={`${siteConfig.resumePdf}#view=FitH`}
            type="application/pdf"
            aria-label={t("resumePage.title")}
            className="h-[calc(100dvh-13rem)] min-h-[520px] w-full"
          >
            <div className="flex h-[calc(100dvh-13rem)] min-h-[520px] flex-col items-center justify-center gap-4 p-10 text-center">
              <FileText
                className="size-9 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                {t("resumePage.previewNote")}
              </p>
              <a
                href={siteConfig.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ size: "md" })}
              >
                <ExternalLink aria-hidden="true" />
                {t("resumePage.open")}
              </a>
            </div>
          </object>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          {t("resumePage.note")}
        </p>
      </div>
    </div>
  );
}
