import type { TranslationKey } from "@/lib/i18n/config";

export type SkillCategoryIcon = "code" | "server" | "layers" | "database" | "wrench" | "cpu";

export type SkillIcon =
  | "java"
  | "python"
  | "c"
  | "cpp"
  | "spring"
  | "springboot"
  | "springsecurity"
  | "rest"
  | "microservices"
  | "websocket"
  | "jwt"
  | "html"
  | "css"
  | "javascript"
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "mysql"
  | "mongodb"
  | "postgresql"
  | "git"
  | "github"
  | "maven"
  | "vscode"
  | "prisma"
  | "oop"
  | "dsa"
  | "mvc"
  | "problemsolving"
  | "apiintegration";

export type Skill = {
  name: string;
  icon: SkillIcon;
  color: string;
  mono?: boolean;
  descriptionKey: TranslationKey;
};

export type SkillCategory = {
  id: "languages" | "backend" | "frontend" | "database" | "tools" | "core";
  icon: SkillCategoryIcon;
  nameKey: TranslationKey;
  descriptionKey: TranslationKey;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    icon: "code",
    nameKey: "skills.categories.languages.name",
    descriptionKey: "skills.categories.languages.description",
    skills: [
      {
        name: "Java",
        icon: "java",
        color: "#F89820",
        descriptionKey: "skills.items.java",
      },
      {
        name: "Python",
        icon: "python",
        color: "#3776AB",
        descriptionKey: "skills.items.python",
      },
      { name: "C", icon: "c", color: "#659AD2", descriptionKey: "skills.items.c" },
      {
        name: "C++",
        icon: "cpp",
        color: "#00599C",
        descriptionKey: "skills.items.cpp",
      },
    ],
  },
  {
    id: "backend",
    icon: "server",
    nameKey: "skills.categories.backend.name",
    descriptionKey: "skills.categories.backend.description",
    skills: [
      {
        name: "Spring Boot",
        icon: "springboot",
        color: "#6DB33F",
        descriptionKey: "skills.items.springboot",
      },
      {
        name: "Spring MVC",
        icon: "spring",
        color: "#6DB33F",
        descriptionKey: "skills.items.springmvc",
      },
      {
        name: "Spring Security",
        icon: "springsecurity",
        color: "#6DB33F",
        descriptionKey: "skills.items.springsecurity",
      },
      {
        name: "RESTful APIs",
        icon: "rest",
        color: "#22D3EE",
        descriptionKey: "skills.items.restapi",
      },
      {
        name: "Microservices",
        icon: "microservices",
        color: "#A78BFA",
        descriptionKey: "skills.items.microservices",
      },
      {
        name: "WebSocket",
        icon: "websocket",
        color: "#F59E0B",
        descriptionKey: "skills.items.websocket",
      },
      {
        name: "JWT Authentication",
        icon: "jwt",
        color: "#EC4899",
        descriptionKey: "skills.items.jwt",
      },
    ],
  },
  {
    id: "frontend",
    icon: "layers",
    nameKey: "skills.categories.frontend.name",
    descriptionKey: "skills.categories.frontend.description",
    skills: [
      {
        name: "HTML5",
        icon: "html",
        color: "#E34F26",
        descriptionKey: "skills.items.html",
      },
      {
        name: "CSS3",
        icon: "css",
        color: "#1572B6",
        descriptionKey: "skills.items.css",
      },
      {
        name: "JavaScript",
        icon: "javascript",
        color: "#EAB308",
        descriptionKey: "skills.items.javascript",
      },
      {
        name: "React.js",
        icon: "react",
        color: "#61DAFB",
        descriptionKey: "skills.items.react",
      },
      {
        name: "Next.js",
        icon: "nextjs",
        color: "#FFFFFF",
        mono: true,
        descriptionKey: "skills.items.nextjs",
      },
      {
        name: "TypeScript",
        icon: "typescript",
        color: "#3178C6",
        descriptionKey: "skills.items.typescript",
      },
      {
        name: "Tailwind CSS",
        icon: "tailwind",
        color: "#06B6D4",
        descriptionKey: "skills.items.tailwind",
      },
    ],
  },
  {
    id: "database",
    icon: "database",
    nameKey: "skills.categories.database.name",
    descriptionKey: "skills.categories.database.description",
    skills: [
      {
        name: "MySQL",
        icon: "mysql",
        color: "#4479A1",
        descriptionKey: "skills.items.mysql",
      },
      {
        name: "MongoDB",
        icon: "mongodb",
        color: "#47A248",
        descriptionKey: "skills.items.mongodb",
      },
      {
        name: "PostgreSQL",
        icon: "postgresql",
        color: "#4169E1",
        descriptionKey: "skills.items.postgresql",
      },
    ],
  },
  {
    id: "tools",
    icon: "wrench",
    nameKey: "skills.categories.tools.name",
    descriptionKey: "skills.categories.tools.description",
    skills: [
      { name: "Git", icon: "git", color: "#F05032", descriptionKey: "skills.items.git" },
      {
        name: "GitHub",
        icon: "github",
        color: "#FFFFFF",
        mono: true,
        descriptionKey: "skills.items.github",
      },
      {
        name: "Maven",
        icon: "maven",
        color: "#C71A36",
        descriptionKey: "skills.items.maven",
      },
      {
        name: "VS Code",
        icon: "vscode",
        color: "#007ACC",
        descriptionKey: "skills.items.vscode",
      },
      {
        name: "Prisma",
        icon: "prisma",
        color: "#2D3748",
        mono: true,
        descriptionKey: "skills.items.prisma",
      },
    ],
  },
  {
    id: "core",
    icon: "cpu",
    nameKey: "skills.categories.core.name",
    descriptionKey: "skills.categories.core.description",
    skills: [
      {
        name: "Object-Oriented Programming",
        icon: "oop",
        color: "#A78BFA",
        descriptionKey: "skills.items.oop",
      },
      {
        name: "Data Structures & Algorithms",
        icon: "dsa",
        color: "#22D3EE",
        descriptionKey: "skills.items.dsa",
      },
      {
        name: "MVC Architecture",
        icon: "mvc",
        color: "#818CF8",
        descriptionKey: "skills.items.mvc",
      },
      {
        name: "Problem Solving",
        icon: "problemsolving",
        color: "#F472B6",
        descriptionKey: "skills.items.problemsolving",
      },
      {
        name: "API Integration",
        icon: "apiintegration",
        color: "#34D399",
        descriptionKey: "skills.items.apiintegration",
      },
    ],
  },
];

export const marqueeSkills = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "REST APIs",
  "React",
  "Next.js",
  "TypeScript",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Git",
  "Maven",
];

export type SkillFilterKey = "all" | SkillCategory["id"];

export const skillFilterLabelKeys: Record<SkillFilterKey, TranslationKey> = {
  all: "common.all",
  languages: "skills.categories.languages.name",
  backend: "skills.categories.backend.name",
  frontend: "skills.categories.frontend.name",
  database: "skills.categories.database.name",
  tools: "skills.categories.tools.name",
  core: "skills.categories.core.name",
};
