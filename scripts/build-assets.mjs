// One-off asset pipeline: turns the original WordPress media (kept in _legacy/media)
// into optimised files under public/ and generates the brand logo paths.
//   node scripts/build-assets.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const M = path.join(root, "_legacy", "media");
const P = path.join(root, "public");
const src = (key, file) => path.join(M, key, file);
const ensure = (p) => fs.mkdirSync(p, { recursive: true });

async function webp(input, out, { width, height, fit = "cover", position = "centre", quality = 78 } = {}) {
  ensure(path.dirname(out));
  let img = sharp(input).rotate();
  if (width || height) img = img.resize({ width, height, fit, position, withoutEnlargement: true });
  await img.webp({ quality, effort: 6 }).toFile(out);
}

// ---------- photography ----------
const photos = [
  ["2024_02_Bg.jpg", "Bg.jpg", "images/hero/columns.webp", { width: 1600, quality: 80 }],
  ["2024_02_Bg.jpg", "Bg.jpg", "images/hero/columns-arch.webp", { width: 900, height: 1200, position: "right", quality: 82 }],
  ["2026_10_About1.jpg", "About1.jpg", "images/hero/columns-soft.webp", { width: 1600, quality: 70 }],
  ["2024_02_Dispute-Resolution-main.jpg", "Dispute-Resolution-main.jpg", "images/hero/counsel.webp", { width: 1600 }],
];

const practice = {
  "banking-finance": ["2024_03_banking.jpg", "banking.jpg"],
  commercial: ["2024_03_Commercial.jpg", "Commercial.jpg"],
  corporate: ["2024_03_Corporete.jpg", "Corporete.jpg"],
  "data-protection": ["2024_03_Data-protection.jpg", "Data-protection.jpg"],
  "dispute-resolution": ["2024_03_Distprut-resolution.jpg", "Distprut-resolution.jpg"],
  employment: ["2024_03_Employment.jpg", "Employment.jpg"],
  "engineering-construction": ["2024_03_engginerring-constraction.jpg", "engginerring-constraction.jpg"],
  "financial-crime-investigations": ["2024_03_Finacial-crime.jpg", "Finacial-crime.jpg"],
  "financial-services": ["2024_03_Finacial-Services.jpg", "Finacial-Services.jpg"],
  ict: ["2024_03_ICT.jpg", "ICT.jpg"],
  insurance: ["2024_03_Insurance.jpg", "Insurance.jpg"],
  "intellectual-property": ["2024_03_Intelligent-Property.jpg", "Intelligent-Property.jpg"],
  "international-arbitration": ["2024_03_Intenatinal-Arbition.jpg", "Intenatinal-Arbition.jpg"],
  "maritime-transport-trade": ["2024_03_Matrine.jpg", "Matrine.jpg"],
  "projects-infrastructure-energy": ["2024_03_Services21.jpg", "Services21.jpg"],
  "real-estate": ["2024_03_Real-Estate.jpg", "Real-Estate.jpg"],
  "regulatory-governance": ["2024_03_Regulatery.jpg", "Regulatery.jpg"],
  tax: ["2024_03_tax.jpg", "tax.jpg"],
  tmt: ["2024_03_TMT.jpg", "TMT.jpg"],
};

const network = {
  uae: ["2024_02_image.jpg", "image.jpg"],
  uk: ["2024_02_UK.jpg", "UK.jpg"],
  ksa: ["2024_02_KSA.jpg", "KSA.jpg"],
  kuwait: ["2024_02_Kuwait.jpg", "Kuwait.jpg"],
  qatar: ["2024_02_Qatar.jpg", "Qatar.jpg"],
  egypt: ["2024_02_Egypt.jpg", "Egypt.jpg"],
  oman: ["2024_02_Oman.jpg", "Oman.jpg"],
  bahrain: ["2024_02_Bahrain.jpg", "Bahrain.jpg"],
  india: ["2024_02_India.jpg", "India.jpg"],
};

// partner logo number -> slug (order as published on the original site)
const partners = {
  1: "adjd", 2: "adgm", 3.4: "aiac", 4: "difc", 5: "creative-city-fujairah", 6: "dwtc", 7: "dso", 8: "spc-free-zone",
  9: "srtip", 10: "dtec", 11: "rakez", 12: "meydan", 13: "masdar-city", 14: "dubai-maritime-city", 15: "hamriyah",
  16: "dubai-commercity", 17: "fujairah-free-zone", 18: "kezad", 19: "ajman-free-zone", 20: "dubai-south", 21: "d3",
  22: "dubai-science-park", 23: "ihc", 24: "dmcc", 25: "dubai-outsource-city", 26: "shams", 27: "saif-zone", 28: "adafz",
  29: "dubai-internet-city", 30: "twofour54", 31: "uaq-ftz", 32: "ajman-media-city", 33: "dhcc", 34: "diac", 35: "dubai-production-city",
  36: "dubai-studio-city", 37: "dubai-media-city", 38: "dafz", 39: "tawazun-industrial-park", 40: "dfsa", 41: "gold-diamond-park",
  42: "expo-city-dubai", 43: "dubai-knowledge-park", 44: "sharjah-healthcare-city", 45: "rak-ports", 46: "dp-world", 47: "jafza",
};
const banks = { "1-1": "adcb", "2-1": "emirates-nbd", "3-1": "fab", "4-2": "dib", "5-1": "cbd", "6-1": "wio", "7-1": "mashreq" };

async function run() {
  for (const [key, file, out, o] of photos) await webp(src(key, file), path.join(P, out), o);
  for (const [slug, [key, file]] of Object.entries(practice))
    await webp(src(key, file), path.join(P, "images/practice", `${slug}.webp`), { width: 1600, quality: 76 });
  for (const [slug, [key, file]] of Object.entries(network))
    await webp(src(key, file), path.join(P, "images/network", `${slug}.webp`), { quality: 84 });
  for (const [n, slug] of Object.entries(partners))
    await webp(src(`2024_03_${n}.jpg`, `${n}.jpg`), path.join(P, "images/partners", `${slug}.webp`), { quality: 88 });
  for (const [n, slug] of Object.entries(banks))
    await webp(src(`2024_02_${n}.jpg`, `${n}.jpg`), path.join(P, "images/banks", `${slug}.webp`), { quality: 88 });

  // founder portrait (the only size published on the original site: 115px)
  ensure(path.join(P, "images/team"));
  await sharp(src("2026_12_1-mustafa-portrait.png", "1-mustafa-portrait.png"))
    .resize(230, 230, { kernel: "lanczos3" })
    .webp({ quality: 90 })
    .toFile(path.join(P, "images/team/mustafa-mahmoud.webp"));

  // corporate profile — kept at the path the firm already links to, so that address survives the move
  ensure(path.join(P, "wp-content/uploads/2026/11"));
  fs.copyFileSync(src("2026_11_Corporate-Profile.pdf", "Corporate-Profile.pdf"), path.join(P, "wp-content/uploads/2026/11/Corporate-Profile.pdf"));

  // ---------- logo paths -> TS module ----------
  const logo = JSON.parse(fs.readFileSync(path.join(root, "_legacy/preview/logo-paths.json"), "utf8"));
  const ts = `// Generated by scripts/build-assets.mjs from the official logo artwork (Corporate Profile PDF).
// Do not edit by hand.
export const LOGO_VIEWBOX = { width: ${logo.viewBox[2]}, height: ${logo.viewBox[3]} } as const;
export const LOGO_LANDMARKS = ${JSON.stringify(logo.landmarks)} as const;
export const LOGO_PATHS = {
${Object.entries(logo.paths).map(([k, d]) => `  ${k}: ${JSON.stringify(d)},`).join("\n")}
} as const;
`;
  ensure(path.join(root, "src/components/brand"));
  fs.writeFileSync(path.join(root, "src/components/brand/logo-paths.ts"), ts);

  // ---------- icons / social image ----------
  const p = logo.paths, [, , W] = logo.viewBox;
  const monoH = logo.landmarks.monogramBottom;
  const mark = (navy, steel, gray) =>
    `<path fill="${navy}" fill-rule="evenodd" d="${p.lrTop}"/><path fill="${steel}" fill-rule="evenodd" d="${p.lrBottom}"/><path fill="${gray}" fill-rule="evenodd" d="${p.beam}"/>`;
  const full = (navy, steel, gray) =>
    mark(navy, steel, gray) +
    `<path fill="${gray}" fill-rule="evenodd" d="${p.scaleL}"/><path fill="${gray}" fill-rule="evenodd" d="${p.scaleR}"/><path fill="${navy}" fill-rule="evenodd" d="${p.wordmark}"/>`;

  // square app icon: monogram on deep navy
  const size = 512, pad = 64;
  const s = (size - pad * 2) / (W * 0.78); // the beam is wider than the letters; zoom in on the monogram
  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" rx="112" fill="#0D1C24"/>
  <g transform="translate(${size / 2 - (W / 2) * s}, ${size / 2 - (monoH / 2) * s}) scale(${s})">${mark("#F4EFE6", "#7FA9C6", "#C9A66B")}</g>
</svg>`;
  fs.writeFileSync(path.join(root, "src/app/icon.svg"), iconSvg);
  await sharp(Buffer.from(iconSvg)).resize(180, 180).png().toFile(path.join(root, "src/app/apple-icon.png"));
  await sharp(Buffer.from(iconSvg)).resize(192, 192).png().toFile(path.join(P, "icon-192.png"));
  await sharp(Buffer.from(iconSvg)).resize(512, 512).png().toFile(path.join(P, "icon-512.png"));

  // Open Graph card (1200x630)
  const ogScale = 0.62;
  const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#10242E"/><stop offset="1" stop-color="#081218"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#C9A66B" stroke-opacity="0.35"/>
  <g transform="translate(${600 - (W * ogScale) / 2}, 120) scale(${ogScale})">${full("#F4EFE6", "#7FA9C6", "#AEB3B8")}</g>
  <text x="600" y="440" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="46" fill="#F4EFE6">Where trust meets legal resolution</text>
  <text x="600" y="500" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="20" letter-spacing="6" fill="#C9A66B">LEGAL CONSULTANCY  ·  UNITED ARAB EMIRATES</text>
</svg>`;
  await sharp(Buffer.from(og)).png().toFile(path.join(P, "og.png"));

  console.log("assets built");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
