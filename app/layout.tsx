import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
import { getDictionary, defaultLocale } from "@/lib/i18n/config";
import { siteConfig } from "@/data/site";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { BackToTop } from "@/components/back-to-top";
import { CursorGlow } from "@/components/cursor-glow";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-hindi",
  subsets: ["devanagari", "latin"],
  display: "swap",
});

const en = getDictionary(defaultLocale);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: en.meta.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: en.meta.description,
  applicationName: `${siteConfig.name} — Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  keywords: [
    "Hritik Singh",
    "Full Stack Java Developer",
    "Java Developer",
    "Spring Boot Developer",
    "React Developer",
    "Software Engineer",
    "Backend Developer",
    "Portfolio",
    "Jagannath University",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: "website",
    siteName: `${siteConfig.name} — Portfolio`,
    title: en.meta.title,
    description: en.meta.description,
    url: "/",
    locale: en.meta.locale,
    alternateLocale: ["hi_IN"],
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: en.meta.ogAlt,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: en.meta.title,
    description: en.meta.description,
    images: [{ url: "/og-image.png", alt: en.meta.ogAlt }],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
    ],
    shortcut: ["/icon.svg"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#07080c" },
  ],
  colorScheme: "light dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phone,
  jobTitle: "Full Stack Java Developer",
  description: en.meta.description,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
    addressRegion: "Rajasthan",
  },
  sameAs: [siteConfig.github, siteConfig.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Jagannath University, Jaipur",
  },
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "REST APIs",
    "Microservices",
    "React.js",
    "Next.js",
    "TypeScript",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${notoDevanagari.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          // Escape "<" so the payload cannot terminate the script element.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Providers>
          <a
            href="#main-content"
            className="sr-only rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
          >
            {en.a11y.skipToContent}
          </a>
          <ScrollProgress />
          <CursorGlow />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
