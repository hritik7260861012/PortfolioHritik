import type { Metadata } from "next";
import { ResumeContent } from "@/components/resume-content";
import { getDictionary, defaultLocale } from "@/lib/i18n/config";

const en = getDictionary(defaultLocale);

export const metadata: Metadata = {
  title: { absolute: en.resumePage.metaTitle },
  description: en.resumePage.metaDescription,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: en.resumePage.metaTitle,
    description: en.resumePage.metaDescription,
    url: "/resume",
  },
};

export default function ResumePage() {
  return <ResumeContent />;
}
