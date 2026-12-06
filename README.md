# Hritik Singh — Portfolio

A premium, production-ready personal portfolio for **Hritik Singh**, a Full Stack Java Developer. Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Motion.

The site is fully bilingual (**English / हिन्दी**), ships with three theme modes (**Dark / Light / System**), and pulls live GitHub statistics and contribution activity from public APIs. All content is separated from UI code so it can be updated without touching component markup.

---

## Highlights

- **Bilingual by design** — English (default) and natural, professional Hindi. Switching is instant, preserves scroll position, updates `<html lang>`, document title, description and Open Graph tags, and persists in `localStorage` (with optional `?lang=hi` in the URL).
- **Three themes** — dark (first visit), light, and system. System mode follows the OS preference and updates live. No theme flash: `next-themes` injects the theme before paint, and colours use semantic CSS variables.
- **Real content only** — no invented experience, fake metrics, or placeholder success states. Live GitHub data comes from public APIs, with honest loading, empty, and error states.
- **Featured work** — CollegeFinder and ATS Resume Checker, with verified live and repository links.
- **Accessible** — skip link, semantic landmarks, visible focus rings, labelled icon buttons, keyboard-friendly navigation and mobile menu, reduced-motion support, and high-contrast colour tokens.
- **Performance-minded** — static shell, client-only live data, lazy GitHub fetching with `IntersectionObserver`, `next/font`, and no unnecessary runtime dependencies.
- **Print-friendly** — `/resume` renders a clean paper layout; printing hides site chrome and produces a tidy document. A generated two-page PDF resume is also included.

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Cache Components, Partial Prefetching) |
| UI runtime | React 19.3 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS 4.3 via `@tailwindcss/turbopack` |
| Animation | Motion 15 (`motion/react`) |
| Icons | Lucide React + React Icons |
| Class names | `tailwind-merge` via `cn()` |
| Theming | `next-themes` |
| Fonts | Geist, Geist Mono, Noto Sans Devanagari (`next/font`) |
| Assets | `sharp` (OG image, icons, favicon) |
| PDF | `pdf-lib` |

---

## Getting started

### Requirements

- Node.js 20.9+ (developed on Node 22)
- npm 10+

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

### Full verification

```bash
npm run verify
```

This runs TypeScript, ESLint, and a production build in sequence.

### Regenerate static assets and the PDF resume

```bash
npm run assets   # favicon, SVG/PNG icons, Apple touch icon, OG image
npm run resume   # PDF at public/resume/Hritik-Singh-Resume.pdf
```

To use your own files, drop them in `assets/` as `resume.pdf` and
`profile.jpg` (square, face centered), then run:

```bash
npm run media    # copies the resume + rebuilds every icon/OG asset from your photo
```

See `assets/README.txt` for details. The generated files are already committed
to `public/` and `app/favicon.ico`, so a normal deploy does not need to run
these scripts. Re-run them after changing the photo, monogram, brand colours,
OG copy, or resume content.

---

## Environment variables

Create `.env.local` for local development, and set the same values in your hosting provider.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site origin used for metadata, Open Graph, sitemap, robots, and JSON-LD. Falls back to `http://localhost:3000`. Use the full URL, e.g. `https://hritiksingh.dev`. |
| `RESEND_API_KEY` | Optional | Enables contact-form delivery through [Resend](https://resend.com). |
| `CONTACT_TO_EMAIL` | Optional | Destination inbox. Defaults to the email in `data/site.ts`. |
| `CONTACT_FROM_EMAIL` | Optional | Verified Resend sender, e.g. `Portfolio <hello@yourdomain.com>`. Defaults to Resend's onboarding sender. |
| `CONTACT_WEBHOOK_URL` | Optional | Alternative to Resend. Receives a JSON `POST` with `name`, `email`, `subject`, `message`, `submittedAt`, and `source`. |

### How contact delivery works

`app/api/contact/route.ts` validates and rate-limits requests on the server, then chooses a provider in this order:

1. **Resend** when `RESEND_API_KEY` is set.
2. **Webhook** when `CONTACT_WEBHOOK_URL` is set.
3. Otherwise it returns **HTTP 503 `{ "error": "not_configured" }`**.

The form never pretends to succeed. When no provider is configured, the UI explains the situation and points people to the direct email address. If both providers are set, Resend wins.

Protections included:

- Server-side validation shared with the client (`lib/contact.ts`).
- Honeypot field (`companyWebsite`).
- Request body and content-type checks.
- In-memory IP rate limit (`lib/rate-limit.ts`, 5 requests / 10 minutes per instance).
- `Cache-Control: no-store` on API responses.

> The in-memory limiter protects a single server instance. For strict production limits across serverless instances, add a durable store such as Upstash Redis.

---

## Project structure

```text
app/
  api/contact/route.ts     Contact delivery endpoint
  resume/page.tsx          Print-friendly resume
  error.tsx                Client error boundary
  loading.tsx              Route loading skeleton
  not-found.tsx            404 page
  layout.tsx               Fonts, metadata, providers, header/footer
  page.tsx                 Home page composition
  globals.css              Design tokens, utilities, print/reduced-motion rules
  manifest.ts              Web app manifest
  robots.ts                robots.txt
  sitemap.ts               sitemap.xml
  icon.svg / favicon.ico   Icons (generated)

components/
  ui/                      Button, tag, brand, reveal, section heading, icons
  *.tsx                    Navbar, hero, about, skills, projects, timeline,
                           certifications, achievements, GitHub, contact, footer
  project-preview.tsx      Original JSX interface mockups
  resume-content.tsx       Bilingual print/PDF resume view

data/
  site.ts                  Contact details, social links, resume paths
  nav.ts                   Navigation items
  skills.ts                6 skill categories, 31 skills
  projects.ts              Featured projects and verified links
  experience.ts            Experience timeline and education
  certifications.ts        5 certifications and DevSummit achievement

lib/
  i18n/                    Dictionaries, typed translation access, provider
  github.ts                GitHub API types and language aggregation
  contact.ts               Shared validation and error codes
  rate-limit.ts            Best-effort in-memory limiter
  utils.ts                 cn() (tailwind-merge), absoluteUrl(), clipboard

locales/
  en.json                  English source of truth
  hi.json                  Hindi translations (matching key tree)

public/
  og-image.png             Social share image (1200×630)
  icon.svg                 SVG favicon / logomark
  icons/                   PWA icons
  resume/                  Generated PDF resume

scripts/
  generate-assets.mjs      Icons, favicon, OG image
  generate-resume.mjs      Two-page PDF via pdf-lib
```

---

## Content and translation

- All visible copy lives in `locales/en.json` and `locales/hi.json`.
- `lib/i18n/config.ts` derives a typed `TranslationKey` union from the English dictionary, so missing keys are caught at compile time.
- `t("key")` returns a string; `tList("key")` returns a string array; `{count}` style interpolation is supported.
- Technical terms (Java, Spring Boot, REST, Docker, etc.) intentionally remain in English in both languages.
- To add a language, extend `locales`, `localeMeta`, and the dictionary map in `lib/i18n/config.ts`.

Theme behaviour lives in `components/providers.tsx`:

```tsx
<ThemeProvider
  attribute="class"
  defaultTheme="dark"
  enableSystem
  storageKey="hritik.theme"
  themes={["light", "dark"]}
>
```

Language persistence uses the `hritik.locale` key and an external store so hydration stays consistent and switching language never reloads the page.

---

## Live GitHub data

`components/github-activity.tsx` fetches data only when the section approaches the viewport:

- Profile and repositories: `https://api.github.com/users/hritik7260861012`
- Contribution calendar: `https://github-contributions-api.jogruber.de/v4/hritik7260861012?y=last`

If GitHub rate-limits the request or the services are unavailable, the section shows a clear fallback with a retry button and a link to the full GitHub profile. No statistics are fabricated.

The language breakdown is calculated from repository primary languages by repository count, which is why the label reads “Top languages by repository” rather than implying lines of code.

---

## SEO and sharing

- Metadata, canonical URLs, Open Graph, Twitter cards, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and a web app manifest are included.
- Set `NEXT_PUBLIC_SITE_URL` in production so `metadataBase`, canonical links, sitemap and robots point at the real domain.
- Social preview image: `public/og-image.png` (1200×630). Re-run `npm run assets` after changing its copy.
- `app/icon.svg` and generated PNG icons are used for favicons and PWA installs.
- The site is a single route (`/`) with a client-side language toggle, so no `hreflang` alternates are required.

---

## Deployment

### Vercel (recommended)

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL` and, if you want the contact form, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` (or `CONTACT_WEBHOOK_URL`).
4. Deploy. Vercel detects Next.js automatically; no custom build command is needed.

### Any Node host

```bash
npm ci
npm run build
npm run start
```

Ensure the process is served over HTTPS, and set the environment variables listed above. The contact route runs on the Node.js runtime.

---

## Verification notes

- `npm run typecheck`, `npm run lint`, and `npm run build` pass.
- Theme and language choices persist across reloads; system theme reacts to OS changes.
- Responsive layout was audited at 360, 390, 768, 1024, and 1440 px with no horizontal overflow.
- Contact validation is shared between client and server; unconfigured deployments return `503` and show the direct-email fallback.
- External links were checked during development. The supplied Alison parchment preview URL returned `404`, so that certificate intentionally has no link. LinkedIn/GitHub profile URLs and both project live/repo URLs were verified. Udemy may return `403` to automated bots while remaining valid in a browser.
- The project previews are **original JSX interface mockups**, explicitly labelled in the UI as illustrative and not live screenshots.
- The PDF resume is generated in English; the `/resume` page is bilingual and print-friendly.

---

## License and content

The code is free to learn from. Personal content, copy, resume, certificates, and project descriptions belong to Hritik Singh. Do not reuse them as your own.
