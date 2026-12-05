import type { TranslationArrayKey, TranslationKey } from "@/lib/i18n/config";

export type ProjectCategory = "nextjs" | "mern";

export type Project = {
  id: "collegefinder" | "ats";
  title: string;
  taglineKey: TranslationKey;
  descriptionKey: TranslationKey;
  featuresKey: TranslationArrayKey;
  category: ProjectCategory;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  accent: string;
  accentSecondary: string;
};

export const projects: Project[] = [
  {
    id: "collegefinder",
    title: "CollegeFinder",
    taglineKey: "projects.items.collegefinder.tagline",
    descriptionKey: "projects.items.collegefinder.description",
    featuresKey: "projects.items.collegefinder.features",
    category: "nextjs",
    tags: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "NextAuth.js",
      "Zustand",
    ],
    liveUrl: "https://college-ten-rosy.vercel.app/",
    repoUrl: "https://github.com/hritik7260861012/college",
    accent: "#8B5CF6",
    accentSecondary: "#22D3EE",
  },
  {
    id: "ats",
    title: "ATS Resume Checker",
    taglineKey: "projects.items.ats.tagline",
    descriptionKey: "projects.items.ats.description",
    featuresKey: "projects.items.ats.features",
    category: "mern",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "JavaScript",
      "Axios",
      "Multer",
      "PDF-Parse",
      "Mammoth",
    ],
    liveUrl: "https://resume-ats-checker-tw5s.vercel.app/",
    repoUrl: "https://github.com/hritik7260861012/resume-ats-checker",
    accent: "#22D3EE",
    accentSecondary: "#818CF8",
  },
];

export const projectFilters: {
  id: "all" | ProjectCategory;
  labelKey: TranslationKey;
}[] = [
  { id: "all", labelKey: "projects.filters.all" },
  { id: "nextjs", labelKey: "projects.filters.nextjs" },
  { id: "mern", labelKey: "projects.filters.mern" },
];
