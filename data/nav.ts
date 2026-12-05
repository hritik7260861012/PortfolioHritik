import type { TranslationKey } from "@/lib/i18n/config";

export type NavItem = {
  id: string;
  href: string;
  labelKey: TranslationKey;
};

export const navItems: NavItem[] = [
  { id: "home", href: "#home", labelKey: "nav.home" },
  { id: "about", href: "#about", labelKey: "nav.about" },
  { id: "skills", href: "#skills", labelKey: "nav.skills" },
  { id: "projects", href: "#projects", labelKey: "nav.projects" },
  { id: "experience", href: "#experience", labelKey: "nav.experience" },
  { id: "certifications", href: "#certifications", labelKey: "nav.certifications" },
  { id: "contact", href: "#contact", labelKey: "nav.contact" },
];

export const observedSectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certifications",
  "contact",
];
