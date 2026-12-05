import type { ComponentType, CSSProperties } from "react";
import {
  Boxes,
  Braces,
  CodeXml,
  Cpu,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Plug,
  Puzzle,
  Radio,
  Server,
  Wrench,
  Webhook,
} from "lucide-react";
import { FaGithub, FaJava, FaLinkedin } from "react-icons/fa6";
import {
  SiApachemaven,
  SiC,
  SiCplusplus,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { SkillCategoryIcon, SkillIcon } from "@/data/skills";

type GlyphProps = {
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean;
};

type Glyph = ComponentType<GlyphProps>;

const skillIcons: Record<SkillIcon, Glyph> = {
  java: FaJava,
  python: SiPython,
  c: SiC,
  cpp: SiCplusplus,
  spring: SiSpring,
  springboot: SiSpringboot,
  springsecurity: SiSpringsecurity,
  rest: Webhook,
  microservices: Boxes,
  websocket: Radio,
  jwt: KeyRound,
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  mysql: SiMysql,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  git: SiGit,
  github: SiGithub,
  maven: SiApachemaven,
  vscode: CodeXml,
  prisma: SiPrisma,
  oop: Braces,
  dsa: GitBranch,
  mvc: Layers,
  problemsolving: Puzzle,
  apiintegration: Plug,
};

const categoryIcons: Record<SkillCategoryIcon, Glyph> = {
  code: CodeXml,
  server: Server,
  layers: Layers,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export function SkillGlyph({
  icon,
  className,
}: {
  icon: SkillIcon;
  className?: string;
}) {
  const Icon = skillIcons[icon] ?? CodeXml;
  return <Icon className={className} aria-hidden />;
}

export function CategoryGlyph({
  icon,
  className,
}: {
  icon: SkillCategoryIcon;
  className?: string;
}) {
  const Icon = categoryIcons[icon] ?? CodeXml;
  return <Icon className={className} aria-hidden />;
}

export { FaGithub, FaJava, FaLinkedin };
