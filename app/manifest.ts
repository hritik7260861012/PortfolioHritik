import type { MetadataRoute } from "next";
import { getDictionary, defaultLocale } from "@/lib/i18n/config";
import { siteConfig } from "@/data/site";

const en = getDictionary(defaultLocale);

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — ${en.meta.jobTitle}`,
    short_name: siteConfig.firstName,
    description: en.meta.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#07080c",
    theme_color: "#07080c",
    lang: "en",
    dir: "ltr",
    categories: ["portfolio", "technology", "developer"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
