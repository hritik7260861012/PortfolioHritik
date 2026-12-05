export const siteConfig = {
  name: "Hritik Singh",
  firstName: "Hritik",
  email: "ritiksingh53753@gmail.com",
  phone: "+91 7260861012",
  phoneHref: "+917260861012",
  location: "India",
  linkedin: "https://www.linkedin.com/in/hritik-singh7260/",
  github: "https://github.com/hritik7260861012",
  githubUsername: "hritik7260861012",
  resumePdf: "/resume/Hritik-Singh-Resume.pdf",
  resumePage: "/resume",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
