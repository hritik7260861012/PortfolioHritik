import { access, copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { generateBrandAssets } from "./generate-assets.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = path.join(root, "assets");
const resumeDir = path.join(root, "public", "resume");
const resumeTarget = path.join(resumeDir, "Hritik-Singh-Resume.pdf");

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

/** Finds the first matching file in `assets/`, case-insensitively. */
async function findAsset(candidates) {
  if (!(await exists(assetsDir))) return null;

  const entries = await readdir(assetsDir);
  const byLowerName = new Map(entries.map((entry) => [entry.toLowerCase(), entry]));

  for (const candidate of candidates) {
    const actual = byLowerName.get(candidate.toLowerCase());
    if (actual) {
      const fullPath = path.join(assetsDir, actual);
      if (await exists(fullPath)) return fullPath;
    }
  }
  return null;
}

async function main() {
  const resume = await findAsset([
    "resume.pdf",
    "hritik-singh-resume.pdf",
    "cv.pdf",
    "hritik resume.pdf",
  ]);

  if (resume) {
    await mkdir(resumeDir, { recursive: true });
    await copyFile(resume, resumeTarget);
    console.log(`Resume: copied ${path.relative(root, resume)} → public/resume/Hritik-Singh-Resume.pdf`);
  } else {
    console.warn(
      "Resume: no PDF found. Add assets/resume.pdf (or cv.pdf) and run `npm run media` again.",
    );
  }

  const photo = await findAsset([
    "profile.jpg",
    "profile.jpeg",
    "profile.png",
    "profile.webp",
    "avatar.jpg",
    "avatar.jpeg",
    "avatar.png",
    "avatar.webp",
    "photo.jpg",
    "photo.jpeg",
    "photo.png",
    "photo.webp",
    "image.jpg",
    "image.jpeg",
    "image.png",
    "image.webp",
  ]);

  let photoDataUri = null;

  if (photo) {
    const normalized = await sharp(photo)
      .rotate()
      .resize(512, 512, {
        fit: "cover",
        position: sharp.strategy.attention,
      })
      .jpeg({ quality: 90, mozjpeg: true })
      .toBuffer();

    await mkdir(path.join(root, "public", "brand"), { recursive: true });
    await writeFile(path.join(root, "public", "brand", "avatar.jpg"), normalized);
    photoDataUri = `data:image/jpeg;base64,${normalized.toString("base64")}`;
    console.log(`Photo: using ${path.relative(root, photo)} for the logo, favicon and OG image.`);
  } else {
    console.warn(
      "Photo: no image found. Add assets/profile.jpg (or .png/.webp) and run `npm run media` again.",
    );
  }

  await generateBrandAssets({ photoDataUri });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
