import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const iconsDir = path.join(publicDir, "icons");

const FONT = "Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif";
const MONO = "Consolas, SFMono-Regular, Menlo, monospace";

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function monogramMarkup(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512" role="img" aria-label="Hritik Singh monogram">
  <defs>
    <radialGradient id="violet" cx="0.24" cy="0.16" r="0.75">
      <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#7c3aed" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="cyan" cx="0.84" cy="0.9" r="0.7">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#0891b2" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.26"/>
      <stop offset="55%" stop-color="#ffffff" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.14"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="116" fill="#0b0c12"/>
  <rect width="512" height="512" rx="116" fill="url(#violet)"/>
  <rect width="512" height="512" rx="116" fill="url(#cyan)"/>
  <rect x="4" y="4" width="504" height="504" rx="112" fill="none" stroke="url(#edge)" stroke-width="3"/>
  <text x="256" y="326" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700" letter-spacing="-16" fill="#ffffff">HS</text>
</svg>`;
}

function photoMarkup(size, dataUri) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512" role="img" aria-label="Hritik Singh">
  <defs>
    <clipPath id="rounded">
      <rect width="512" height="512" rx="116"/>
    </clipPath>
    <linearGradient id="photoEdge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>
      <stop offset="52%" stop-color="#ffffff" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="photoShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="62%" stop-color="#07080c" stop-opacity="0"/>
      <stop offset="100%" stop-color="#07080c" stop-opacity="0.34"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="116" fill="#0b0c12"/>
  <g clip-path="url(#rounded)">
    <image href="${dataUri}" x="0" y="0" width="512" height="512" preserveAspectRatio="xMidYMid slice"/>
    <rect width="512" height="512" fill="url(#photoShade)"/>
  </g>
  <rect x="4" y="4" width="504" height="504" rx="112" fill="none" stroke="url(#photoEdge)" stroke-width="4"/>
</svg>`;
}

export function logoMarkup(size, photoDataUri = null) {
  return photoDataUri ? photoMarkup(size, photoDataUri) : monogramMarkup(size);
}

function ogBadge(photoDataUri) {
  if (!photoDataUri) {
    return `<rect width="52" height="52" rx="14" fill="#0b0c12" stroke="#ffffff" stroke-opacity="0.14"/>
    <text x="26" y="35" text-anchor="middle" font-family="${FONT}" font-size="20" font-weight="700" fill="#ffffff">HS</text>`;
  }
  return `<g clip-path="url(#badgeClip)">
      <image href="${photoDataUri}" x="0" y="0" width="52" height="52" preserveAspectRatio="xMidYMid slice"/>
    </g>
    <rect width="52" height="52" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.2"/>`;
}

function ogPhotoPanel(photoDataUri) {
  return `<g transform="translate(716 118)">
    <rect width="418" height="394" rx="22" fill="#080a10" stroke="#ffffff" stroke-opacity="0.1"/>
    <g clip-path="url(#panelClip)">
      <image href="${photoDataUri}" x="1" y="1" width="416" height="392" preserveAspectRatio="xMidYMid slice"/>
      <rect y="250" width="418" height="144" fill="url(#panelShade)"/>
    </g>
    <rect width="418" height="394" rx="22" fill="none" stroke="#ffffff" stroke-opacity="0.08"/>
    <rect x="20" y="20" width="188" height="40" rx="20" fill="#07080c" fill-opacity="0.62"/>
    <circle cx="42" cy="40" r="6" fill="#34d399"/>
    <text x="58" y="45" font-family="${FONT}" font-size="13" font-weight="600" fill="#e2e8f0">Open to opportunities</text>
  </g>`;
}

function ogCodePanel(codeLines) {
  return `<g transform="translate(716 118)">
    <rect width="418" height="394" rx="22" fill="#080a10" stroke="#ffffff" stroke-opacity="0.1"/>
    <rect x="1" y="1" width="416" height="44" rx="21" fill="#ffffff" fill-opacity="0.03"/>
    <circle cx="26" cy="23" r="5" fill="#ff5f57"/>
    <circle cx="46" cy="23" r="5" fill="#febc2e"/>
    <circle cx="66" cy="23" r="5" fill="#28c840"/>
    <rect x="98" y="13" width="196" height="20" rx="6" fill="#ffffff" fill-opacity="0.045"/>
    <text x="108" y="28" font-family="${MONO}" font-size="11" fill="#94a3b8">PortfolioController.java</text>
    <rect x="334" y="13" width="58" height="20" rx="10" fill="#8b5cf6" fill-opacity="0.16" stroke="#8b5cf6" stroke-opacity="0.3"/>
    <text x="363" y="27" text-anchor="middle" font-family="${MONO}" font-size="9" fill="#c4b5fd">Java 21</text>
    <g transform="translate(30 82)">${codeLines}</g>
    <rect x="30" y="304" width="358" height="1" fill="#ffffff" fill-opacity="0.07"/>
    <circle cx="36" cy="334" r="3" fill="#34d399"/>
    <text x="48" y="339" font-family="${MONO}" font-size="11" fill="#94a3b8">Build successful — ready to create.</text>
    <text x="350" y="339" font-family="${MONO}" font-size="10" fill="#64748b">main</text>
  </g>`;
}

export function ogMarkup(photoDataUri = null) {
  const chips = ["Java", "Spring Boot", "React", "Next.js"];
  const chipMarkup = chips
    .map(
      (chip, index) =>
        `<g transform="translate(${index * 146} 0)">
          <rect width="132" height="34" rx="17" fill="#ffffff" fill-opacity="0.045" stroke="#ffffff" stroke-opacity="0.12"/>
          <circle cx="17" cy="17" r="3" fill="#8b5cf6"/>
          <text x="29" y="22" font-family="${FONT}" font-size="14" fill="#cbd5e1">${escapeXml(chip)}</text>
        </g>`,
    )
    .join("");

  const codeLines = [
    '<text x="0" y="0" font-family="' + MONO + '" font-size="14" fill="#a78bfa">@RestController</text>',
    '<text x="0" y="26" font-family="' + MONO + '" font-size="14" fill="#94a3b8">@RequestMapping(<tspan fill="#6ee7b7">"/api/profile"</tspan>)</text>',
    '<text x="0" y="52" font-family="' + MONO + '" font-size="14" fill="#c4b5fd">public class <tspan fill="#67e8f9">Portfolio</tspan> {</text>',
    '<text x="18" y="84" font-family="' + MONO + '" font-size="14" fill="#c4b5fd">public <tspan fill="#67e8f9">Developer</tspan> get() {</text>',
    '<text x="36" y="116" font-family="' + MONO + '" font-size="14" fill="#c4b5fd">return <tspan fill="#fbbf24">Status</tspan>.OPEN_TO_WORK;</text>',
    '<text x="18" y="148" font-family="' + MONO + '" font-size="14" fill="#c4b5fd">}</text>',
    '<text x="0" y="174" font-family="' + MONO + '" font-size="14" fill="#c4b5fd">}</text>',
  ].join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#07080c"/>
      <stop offset="55%" stop-color="#090b12"/>
      <stop offset="100%" stop-color="#0b0c14"/>
    </linearGradient>
    <radialGradient id="glowViolet" cx="0.16" cy="0.08" r="0.65">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowCyan" cx="0.92" cy="0.96" r="0.6">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="name" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="65%" stop-color="#ddd6fe"/>
      <stop offset="100%" stop-color="#a5f3fc"/>
    </linearGradient>
    <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8b5cf6"/>
      <stop offset="70%" stop-color="#22d3ee" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="panelShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#07080c" stop-opacity="0"/>
      <stop offset="100%" stop-color="#07080c" stop-opacity="0.82"/>
    </linearGradient>
    <clipPath id="badgeClip">
      <rect width="52" height="52" rx="14"/>
    </clipPath>
    <clipPath id="panelClip">
      <rect x="1" y="1" width="416" height="392" rx="21"/>
    </clipPath>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
    <mask id="gridMask">
      <radialGradient id="gridFade" cx="0.5" cy="0.42" r="0.72">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <rect width="1200" height="630" fill="url(#gridFade)"/>
    </mask>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)" mask="url(#gridMask)"/>
  <rect width="1200" height="630" fill="url(#glowViolet)"/>
  <rect width="1200" height="630" fill="url(#glowCyan)"/>

  <g transform="translate(76 62)">
    ${ogBadge(photoDataUri)}
    <text x="72" y="22" font-family="${FONT}" font-size="13" font-weight="600" letter-spacing="3" fill="#c4b5fd">PORTFOLIO</text>
    <text x="72" y="42" font-family="${FONT}" font-size="13" fill="#94a3b8">Full Stack Java Developer</text>
  </g>

  <text x="76" y="262" font-family="${FONT}" font-size="92" font-weight="700" letter-spacing="-4" fill="url(#name)">Hritik Singh</text>
  <rect x="78" y="292" width="360" height="3" rx="1.5" fill="url(#rule)"/>
  <text x="76" y="352" font-family="${FONT}" font-size="25" fill="#cbd5e1">I build scalable web applications with</text>
  <text x="76" y="388" font-family="${FONT}" font-size="25" fill="#cbd5e1">Java, Spring Boot, React and modern databases.</text>

  <g transform="translate(76 458)">${chipMarkup}</g>

  <g transform="translate(76 566)">
    <circle cx="5" cy="-5" r="4" fill="#34d399"/>
    <text x="18" y="0" font-family="${FONT}" font-size="15" fill="#94a3b8">github.com/hritik7260861012</text>
    <text x="330" y="0" font-family="${FONT}" font-size="15" fill="#64748b">·</text>
    <text x="350" y="0" font-family="${FONT}" font-size="15" fill="#94a3b8">ritiksingh53753@gmail.com</text>
  </g>

  ${photoDataUri ? ogPhotoPanel(photoDataUri) : ogCodePanel(codeLines)}

  <rect x="0" y="629" width="1200" height="1" fill="url(#rule)"/>
</svg>`;
}

async function makePng(svg, size, output) {
  await sharp(Buffer.from(svg))
    .resize(size, size, { fit: "cover" })
    .png({ compressionLevel: 9 })
    .toFile(output);
}

function buildIco(pngBuffer, width, height) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry.writeUInt8(width >= 256 ? 0 : width, 0);
  entry.writeUInt8(height >= 256 ? 0 : height, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(pngBuffer.length, 8);
  entry.writeUInt32LE(22, 12);

  return Buffer.concat([header, entry, pngBuffer]);
}

/**
 * Writes every brand asset from one source of truth. Pass `photoDataUri`
 * (a `data:image/...;base64,...` string) to use a real photo as the mark;
 * omit it to keep the HS monogram.
 */
export async function generateBrandAssets({ photoDataUri = null, log = console.log } = {}) {
  await mkdir(iconsDir, { recursive: true });
  await mkdir(path.join(publicDir, "resume"), { recursive: true });
  await mkdir(path.join(publicDir, "brand"), { recursive: true });

  const logoSvg = logoMarkup(512, photoDataUri);

  await writeFile(path.join(publicDir, "icon.svg"), logoSvg, "utf8");
  await makePng(logoSvg, 192, path.join(iconsDir, "icon-192.png"));
  await makePng(logoSvg, 512, path.join(iconsDir, "icon-512.png"));
  await makePng(logoSvg, 180, path.join(publicDir, "apple-touch-icon.png"));

  const faviconPng = await sharp(Buffer.from(logoMarkup(64, photoDataUri)))
    .resize(32, 32)
    .png()
    .toBuffer();
  await writeFile(path.join(root, "app", "favicon.ico"), buildIco(faviconPng, 32, 32));

  if (photoDataUri) {
    const matches = /^data:image\/\w+;base64,(.+)$/.exec(photoDataUri);
    if (matches) {
      await writeFile(
        path.join(publicDir, "brand", "avatar.jpg"),
        Buffer.from(matches[1], "base64"),
      );
    }
  }

  await sharp(Buffer.from(ogMarkup(photoDataUri)))
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "og-image.png"));

  log("Generated:");
  log("  app/favicon.ico");
  log("  public/icon.svg");
  log("  public/apple-touch-icon.png");
  log("  public/icons/icon-192.png");
  log("  public/icons/icon-512.png");
  log("  public/og-image.png");
  if (photoDataUri) log("  public/brand/avatar.jpg");
}

async function main() {
  await generateBrandAssets();
}

const isMain =
  process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;

if (isMain) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
