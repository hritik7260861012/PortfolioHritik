import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = path.join(root, "public", "resume");
const outputFile = path.join(outputDir, "Hritik-Singh-Resume.pdf");

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 48;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const FOOTER_SPACE = 34;

const colors = {
  ink: rgb(0.07, 0.08, 0.11),
  body: rgb(0.24, 0.26, 0.31),
  muted: rgb(0.42, 0.45, 0.51),
  accent: rgb(0.43, 0.16, 0.86),
  accentSoft: rgb(0.05, 0.45, 0.55),
  line: rgb(0.87, 0.88, 0.91),
  chip: rgb(0.95, 0.95, 0.97),
};

const content = {
  name: "Hritik Singh",
  role: "Full Stack Java Developer",
  contact:
    "ritiksingh53753@gmail.com  ·  +91 7260861012  ·  Jaipur, Rajasthan, India  ·  linkedin.com/in/hritik-singh7260  ·  github.com/hritik7260861012",
  summary:
    "Computer Science Engineering student and aspiring Full Stack Java Developer. I build full-stack applications with Java, Spring Boot, React and modern databases, with a focus on clean backend architecture, REST API design and practical, user-facing interfaces.",
  skills: [
    {
      label: "Languages",
      value: "Java, Python, C, C++",
    },
    {
      label: "Backend",
      value:
        "Spring Boot, Spring MVC, Spring Security, RESTful APIs, Microservices, WebSocket, JWT Authentication",
    },
    {
      label: "Frontend",
      value: "HTML5, CSS3, JavaScript, React.js, Next.js, TypeScript, Tailwind CSS",
    },
    {
      label: "Databases",
      value: "MySQL, MongoDB, PostgreSQL",
    },
    {
      label: "Tools",
      value: "Git, GitHub, Maven, VS Code, Prisma",
    },
    {
      label: "Core CS",
      value:
        "Object-Oriented Programming, Data Structures & Algorithms, MVC Architecture, Problem Solving, API Integration",
    },
  ],
  experience: [
    {
      role: "Frontend Developer Intern",
      company: "Zetheta",
      period: "2026 · Internship",
      bullets: [
        "Developed a multi-step loan application system simulating a digital lending platform.",
        "Built an 8-step dynamic loan application wizard.",
        "Implemented complex form validations and real-time form data handling.",
        "Improved application workflows and overall user experience.",
      ],
      tags: ["Frontend", "Forms", "Validation", "UX"],
    },
    {
      role: "Data Analytics Intern",
      company: "Learn and Build",
      period: "July 2024 – August 2024 · Internship",
      bullets: [
        "Performed data analysis using Python and Excel.",
        "Created interactive dashboards using Power BI.",
        "Generated actionable business insights.",
      ],
      tags: ["Python", "Excel", "Power BI"],
    },
  ],
  projects: [
    {
      title: "CollegeFinder",
      tagline: "College Discovery & Decision Platform",
      description:
        "A college discovery platform designed to help students explore, compare, and make informed decisions about engineering colleges across India.",
      bullets: [
        "45+ engineering colleges with advanced search and filtering.",
        "Detailed profiles, rankings, ratings, courses, fees and placement statistics.",
        "Side-by-side comparison of up to three colleges with persistent state.",
        "Authentication and saved colleges.",
      ],
      tags:
        "Next.js 15 · TypeScript · Tailwind CSS · Prisma · PostgreSQL · NextAuth.js · Zustand",
    },
    {
      title: "ATS Resume Checker",
      tagline: "Resume Analysis Platform",
      description:
        "A full-stack MERN application that evaluates resumes against job descriptions and provides an ATS compatibility score.",
      bullets: [
        "PDF and DOCX resume uploads with backend text extraction.",
        "ATS compatibility score from 0–100.",
        "Keyword matching with matched and missing keyword detection.",
        "REST API integration with real-time analysis results.",
      ],
      tags:
        "React.js · Node.js · Express.js · JavaScript · Axios · Multer · PDF-Parse · Mammoth",
    },
  ],
  education: {
    university: "Jagannath University, Jaipur",
    degree: "Bachelor of Technology (B.Tech) · Computer Science and Engineering",
    period: "2023 – Present · Jaipur, Rajasthan, India",
    focus: "Focus: Java Full Stack Development · Data Structures & Algorithms · Database Systems",
  },
  certifications: [
    "Machine Learning with Artificial Intelligence — Alison",
    "Spring Framework Dependency Injection (DI) — IBM SkillsBuild",
    "Java Training Complete Course for Java Beginners — Udemy",
    "Python — Simplilearn",
    "Introduction to Cybersecurity — IBM SkillsBuild",
  ],
  achievement: {
    title: "DevSummit Hackathon · Participant · 2026",
    description:
      "Collaborated with a team to explore new technical ideas and build a solution under a tight deadline, strengthening teamwork and problem-solving skills.",
  },
  languages: [
    "English — Professional working proficiency",
    "Hindi — Native proficiency",
  ],
  updated: "Updated December 2026",
};

function wrapText(text, font, size, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function main() {
  await mkdir(outputDir, { recursive: true });

  const doc = await PDFDocument.create();
  doc.setTitle("Hritik Singh — Resume");
  doc.setAuthor("Hritik Singh");
  doc.setSubject("Resume of Hritik Singh, Full Stack Java Developer");
  doc.setKeywords([
    "Hritik Singh",
    "Java",
    "Spring Boot",
    "React",
    "Full Stack Developer",
    "Resume",
  ]);
  doc.setCreator("Hritik Singh Portfolio");
  doc.setProducer("pdf-lib");

  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const pages = [];
  let page = null;
  let y = 0;

  function newPage() {
    page = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    pages.push(page);
    y = PAGE_HEIGHT - MARGIN;
  }

  function ensure(space) {
    if (y - space < MARGIN + FOOTER_SPACE) newPage();
  }

  function drawLine(yPos, color = colors.line, thickness = 0.7) {
    page.drawLine({
      start: { x: MARGIN, y: yPos },
      end: { x: PAGE_WIDTH - MARGIN, y: yPos },
      thickness,
      color,
    });
  }

  function paragraph(
    text,
    {
      size = 9.5,
      font = regular,
      color = colors.body,
      lineHeight = 12.5,
      x = MARGIN,
      maxWidth = CONTENT_WIDTH,
      spaceAfter = 0,
    } = {},
  ) {
    const lines = wrapText(text, font, size, maxWidth);
    for (const line of lines) {
      ensure(lineHeight);
      page.drawText(line, { x, y: y - size, size, font, color });
      y -= lineHeight;
    }
    y -= spaceAfter;
  }

  function section(title) {
    ensure(34);
    y -= 6;
    page.drawRectangle({
      x: MARGIN,
      y: y - 9,
      width: 3,
      height: 9,
      color: colors.accent,
    });
    const label = title.toUpperCase();
    page.drawText(label, {
      x: MARGIN + 9,
      y: y - 9,
      size: 9.5,
      font: bold,
      color: colors.accent,
    });
    const labelWidth = bold.widthOfTextAtSize(label, 9.5);
    page.drawLine({
      start: { x: MARGIN + 9 + labelWidth + 10, y: y - 4.5 },
      end: { x: PAGE_WIDTH - MARGIN, y: y - 4.5 },
      thickness: 0.6,
      color: colors.line,
    });
    y -= 20;
  }

  function roleLine(left, right) {
    ensure(15);
    page.drawText(left, {
      x: MARGIN,
      y: y - 10,
      size: 10.5,
      font: bold,
      color: colors.ink,
    });
    if (right) {
      const rightWidth = regular.widthOfTextAtSize(right, 8.5);
      page.drawText(right, {
        x: PAGE_WIDTH - MARGIN - rightWidth,
        y: y - 9.5,
        size: 8.5,
        font: regular,
        color: colors.muted,
      });
    }
    y -= 15;
  }

  function bullet(text) {
    const lines = wrapText(text, regular, 9, CONTENT_WIDTH - 14);
    ensure(lines.length * 12 + 1);
    page.drawCircle({
      x: MARGIN + 3,
      y: y - 5.5,
      size: 1.2,
      color: colors.accent,
    });
    for (const line of lines) {
      page.drawText(line, {
        x: MARGIN + 12,
        y: y - 9,
        size: 9,
        font: regular,
        color: colors.body,
      });
      y -= 12;
    }
    y -= 1;
  }

  function tagLine(text) {
    ensure(13);
    page.drawText(text, {
      x: MARGIN,
      y: y - 8,
      size: 8,
      font: regular,
      color: colors.muted,
    });
    y -= 13;
  }

  function categoryRow(label, value) {
    const labelWidth = 82;
    const lines = wrapText(value, regular, 9, CONTENT_WIDTH - labelWidth);
    const blockHeight = Math.max(12, lines.length * 12);
    ensure(blockHeight + 2);

    page.drawText(label, {
      x: MARGIN,
      y: y - 9,
      size: 9,
      font: bold,
      color: colors.ink,
    });

    let cursor = y;
    for (const line of lines) {
      page.drawText(line, {
        x: MARGIN + labelWidth,
        y: cursor - 9,
        size: 9,
        font: regular,
        color: colors.body,
      });
      cursor -= 12;
    }
    y -= blockHeight + 2;
  }

  // ----------------------------- page 1 ------------------------------------
  newPage();

  page.drawRectangle({
    x: 0,
    y: PAGE_HEIGHT - 6,
    width: PAGE_WIDTH,
    height: 6,
    color: colors.accent,
  });

  page.drawText(content.name, {
    x: MARGIN,
    y: y - 28,
    size: 27,
    font: bold,
    color: colors.ink,
  });
  y -= 34;

  page.drawText(content.role, {
    x: MARGIN,
    y: y - 11,
    size: 11,
    font: bold,
    color: colors.accentSoft,
  });
  y -= 18;

  paragraph(content.contact, {
    size: 8.2,
    color: colors.muted,
    lineHeight: 11,
    spaceAfter: 8,
  });

  drawLine(y, colors.line, 1);
  y -= 14;

  section("Summary");
  paragraph(content.summary, { size: 9.3, lineHeight: 12.4, spaceAfter: 6 });

  section("Technical Skills");
  for (const skill of content.skills) categoryRow(skill.label, skill.value);
  y -= 4;

  section("Experience");
  for (const job of content.experience) {
    roleLine(`${job.role} · ${job.company}`, job.period);
    for (const item of job.bullets) bullet(item);
    tagLine(job.tags.join(" · "));
    y -= 6;
  }

  // ----------------------------- page 2 ------------------------------------
  newPage();

  section("Selected Projects");
  for (const project of content.projects) {
    ensure(18);
    page.drawText(project.title, {
      x: MARGIN,
      y: y - 10,
      size: 10.5,
      font: bold,
      color: colors.ink,
    });
    y -= 14;
    page.drawText(project.tagline, {
      x: MARGIN,
      y: y - 8,
      size: 9,
      font: bold,
      color: colors.accent,
    });
    y -= 14;
    paragraph(project.description, { size: 9, lineHeight: 12 });
    y -= 2;
    for (const item of project.bullets) bullet(item);
    tagLine(project.tags);
    y -= 7;
  }

  section("Education");
  roleLine(
    `${content.education.university} — ${content.education.degree}`,
    null,
  );
  tagLine(content.education.period);
  paragraph(content.education.focus, { size: 9, lineHeight: 12, spaceAfter: 4 });

  section("Certifications");
  for (const certification of content.certifications) bullet(certification);
  y -= 2;

  section("Achievements");
  roleLine(content.achievement.title, null);
  paragraph(content.achievement.description, {
    size: 9,
    lineHeight: 12,
    spaceAfter: 4,
  });

  section("Languages");
  for (const language of content.languages) {
    paragraph(language, { size: 9, lineHeight: 12 });
  }

  section("Contact");
  paragraph(
    "Email: ritiksingh53753@gmail.com  ·  Phone: +91 7260861012  ·  LinkedIn: linkedin.com/in/hritik-singh7260  ·  GitHub: github.com/hritik7260861012",
    { size: 8.8, lineHeight: 12 },
  );

  // ----------------------------- footers -----------------------------------
  const totalPages = pages.length;
  pages.forEach((currentPage, index) => {
    currentPage.drawLine({
      start: { x: MARGIN, y: 34 },
      end: { x: PAGE_WIDTH - MARGIN, y: 34 },
      thickness: 0.6,
      color: colors.line,
    });
    currentPage.drawText("Hritik Singh · Full Stack Java Developer", {
      x: MARGIN,
      y: 24,
      size: 7.5,
      font: regular,
      color: colors.muted,
    });
    const pageLabel = `Page ${index + 1} of ${totalPages}`;
    const pageLabelWidth = regular.widthOfTextAtSize(pageLabel, 7.5);
    currentPage.drawText(pageLabel, {
      x: PAGE_WIDTH - MARGIN - pageLabelWidth,
      y: 24,
      size: 7.5,
      font: regular,
      color: colors.muted,
    });
    currentPage.drawText(content.updated, {
      x: MARGIN,
      y: 12,
      size: 7,
      font: regular,
      color: colors.muted,
    });
  });

  const bytes = await doc.save();
  await import("node:fs/promises").then(({ writeFile }) =>
    writeFile(outputFile, bytes),
  );

  console.log(`Resume PDF generated: ${path.relative(root, outputFile)}`);
  console.log(`Pages: ${pages.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
