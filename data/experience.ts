import type { TranslationArrayKey, TranslationKey } from "@/lib/i18n/config";

export type Experience = {
  id: "zetheta" | "learnbuild";
  company: string;
  companyShort: string;
  accent: string;
  roleKey: TranslationKey;
  periodKey: TranslationKey;
  typeKey: TranslationKey;
  bulletsKey: TranslationArrayKey;
  tagsKey: TranslationArrayKey;
};

export const experiences: Experience[] = [
  {
    id: "zetheta",
    company: "Zetheta",
    companyShort: "Z",
    accent: "#8B5CF6",
    roleKey: "experience.items.zetheta.role",
    periodKey: "experience.items.zetheta.period",
    typeKey: "experience.items.zetheta.type",
    bulletsKey: "experience.items.zetheta.bullets",
    tagsKey: "experience.items.zetheta.tags",
  },
  {
    id: "learnbuild",
    company: "Learn and Build",
    companyShort: "LB",
    accent: "#22D3EE",
    roleKey: "experience.items.learnbuild.role",
    periodKey: "experience.items.learnbuild.period",
    typeKey: "experience.items.learnbuild.type",
    bulletsKey: "experience.items.learnbuild.bullets",
    tagsKey: "experience.items.learnbuild.tags",
  },
];

export const education = {
  universityKey: "education.university",
  degreeKey: "education.degree",
  fieldKey: "education.field",
  periodKey: "education.period",
  locationKey: "education.location",
  statusKey: "education.status",
  focusKey: "education.focus",
} as const;
