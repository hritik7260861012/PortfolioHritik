import type { TranslationKey } from "@/lib/i18n/config";

export type Certification = {
  id: "ml" | "springdi" | "java" | "python" | "security";
  titleKey: TranslationKey;
  issuer: string;
  issuerShort: string;
  accent: string;
  url?: string;
  requiresSignIn?: boolean;
};

/**
 * Only links that were verified during development are included.
 * The Alison parchment preview URL supplied for the ML certificate returned
 * HTTP 404, so that card intentionally has no outbound link.
 */
export const certifications: Certification[] = [
  {
    id: "ml",
    titleKey: "certifications.items.ml",
    issuer: "Alison",
    issuerShort: "A",
    accent: "#2563EB",
  },
  {
    id: "springdi",
    titleKey: "certifications.items.springdi",
    issuer: "IBM SkillsBuild",
    issuerShort: "IBM",
    accent: "#0F62FE",
    url: "https://skills.yourlearning.ibm.com/certificate/URL-26CF0B475601",
    requiresSignIn: true,
  },
  {
    id: "java",
    titleKey: "certifications.items.java",
    issuer: "Udemy",
    issuerShort: "U",
    accent: "#A435F0",
    url: "https://www.udemy.com/certificate/UC-899077fe-280d-48b1-ad90-cd8aaebc491f/",
  },
  {
    id: "python",
    titleKey: "certifications.items.python",
    issuer: "Simplilearn",
    issuerShort: "S",
    accent: "#F97316",
  },
  {
    id: "security",
    titleKey: "certifications.items.security",
    issuer: "IBM SkillsBuild",
    issuerShort: "IBM",
    accent: "#0F62FE",
  },
];

export const achievement = {
  id: "devsummit",
  titleKey: "achievements.items.devsummit.title",
  roleKey: "achievements.items.devsummit.role",
  year: "2026",
  descriptionKey: "achievements.items.devsummit.description",
  bulletsKey: "achievements.items.devsummit.bullets",
  tagsKey: "achievements.items.devsummit.tags",
} as const;
