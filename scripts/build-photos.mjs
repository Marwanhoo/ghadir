// Downloads the placeholder photography of the UAE from Wikimedia Commons (free licences) and writes
// web-sized copies to public/images/uae/, plus the credits list the site shows (src/content/photos.ts).
//
//   node scripts/build-photos.mjs          # fetch whatever is missing
//   node scripts/build-photos.mjs --force  # fetch everything again
//
// These pictures stand in until the firm supplies its own photography. To add one: find the file on
// commons.wikimedia.org, add a line below with its exact "File:" title, and run the script.
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "public", "images", "uae");
const creditsFile = path.join(root, "src", "content", "photos.ts");
const force = process.argv.includes("--force");
const UA = "site-image-build/1.0 (static site build; images credited)";

/** slug → Commons file. `width` is the widest copy kept; `place` is shown in captions. */
const PHOTOS = [
  { slug: "dubai-towers", file: "Museum of the Future 9.jpg", place: "Dubai" },
  { slug: "dubai-metro", file: "5034 entering World Trade Centre Station, Dubai Metro 20240426.jpg", place: "Dubai" },
  { slug: "dubai-marina", file: "Dubai Marina (12627723853).jpg", place: "Dubai" },
  { slug: "dubai-skyline", file: "Dubai 2012 – West Dubai panorama.jpg", place: "Dubai", width: 4800 },
  { slug: "burj-sunset", file: "The Dubai Fountain & Burj Khalifa Pixabay.jpg", place: "Dubai" },
  { slug: "downtown-aerial", file: "Vue du haut Burj.jpg", place: "Dubai" },
  { slug: "creek-abra", file: "Boat on the Creek.jpg", place: "Dubai" },
  { slug: "creek-trade", file: "Busy Creek.jpg", place: "Dubai" },
  { slug: "louvre-dome", file: "Visitors at Louvre Abu Dhabi.jpg", place: "Abu Dhabi" },
  { slug: "louvre-light", file: "Louvre abu dhabi, interno, cortile coperto 01.jpg", place: "Abu Dhabi" },
  { slug: "louvre-water", file: "Louvre abu dhabi, interno, cortile coperto 02.jpg", place: "Abu Dhabi" },
  { slug: "mosque-arches", file: "Abu dhabi, Moschea dello Sceicco Zayed, atrio della sala di preghiera 01.jpg", place: "Abu Dhabi" },
  { slug: "mosque-floor", file: "Abu dhabi, Moschea dello Sceicco Zayed, atrio della sala di preghiera, pavimento in marmi intarsiati.jpg", place: "Abu Dhabi" },
  { slug: "mosque-hall", file: "Abu dhabi, Moschea dello Sceicco Zayed, aula di preghiera, 08.jpg", place: "Abu Dhabi" },
  { slug: "fujairah-fort", file: "Fujairah Fort Front View.jpg", place: "Fujairah" },
  { slug: "bithnah-fort", file: "Al Bithnah Fort, Fujairah, UAE.jpg", place: "Fujairah" },
  { slug: "dunes", file: "Desert Dunes.jpg", place: "United Arab Emirates" },
  { slug: "dunes-sunset", file: "Fog in the sands.jpg", place: "United Arab Emirates" },
];

const strip = (html) => (html || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

async function describe(photo) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.search = new URLSearchParams({
    action: "query",
    format: "json",
    titles: `File:${photo.file}`,
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: String(photo.width ?? 2560),
    iiextmetadatafilter: "Artist|LicenseShortName|LicenseUrl",
  }).toString();
  // The API answers "too many requests" in plain text when asked too quickly: wait and ask again.
  let json = null;
  for (let attempt = 0; attempt < 6 && !json; attempt++) {
    const res = await fetch(api, { headers: { "User-Agent": UA } });
    const text = await res.text();
    try {
      json = JSON.parse(text);
    } catch {
      await new Promise((r) => setTimeout(r, 5000 * (attempt + 1)));
    }
  }
  if (!json) throw new Error(`Commons did not answer for: ${photo.file}`);
  const page = Object.values(json.query?.pages ?? {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) throw new Error(`not found on Commons: ${photo.file}`);
  const meta = info.extmetadata ?? {};
  return {
    download: (info.thumburl || info.url).split("?")[0],
    source: info.descriptionurl,
    author: strip(meta.Artist?.value).slice(0, 80) || "Unknown",
    licence: strip(meta.LicenseShortName?.value) || "See source",
    licenceUrl: meta.LicenseUrl?.value ?? "",
  };
}

fs.mkdirSync(outDir, { recursive: true });
const credits = [];
for (const photo of PHOTOS) {
  const target = path.join(outDir, `${photo.slug}.webp`);
  const info = await describe(photo);
  if (force || !fs.existsSync(target)) {
    const res = await fetch(info.download, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`${photo.slug}: download failed (${res.status})`);
    const buffer = Buffer.from(await res.arrayBuffer());
    await sharp(buffer)
      .rotate()
      .resize({ width: photo.width ?? 2400, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(target);
    await new Promise((r) => setTimeout(r, 400)); // be gentle with the image servers
  }
  await new Promise((r) => setTimeout(r, 1200)); // stay well under the API's rate limit
  const meta = await sharp(target).metadata();
  credits.push({ slug: photo.slug, place: photo.place, width: meta.width, height: meta.height, author: info.author, licence: info.licence, licenceUrl: info.licenceUrl, source: info.source });
  console.log(`${photo.slug.padEnd(18)} ${meta.width}x${meta.height}  ${(fs.statSync(target).size / 1024).toFixed(0)} KB  ${info.licence} — ${info.author}`);
}

const body = credits
  .map(
    (c) =>
      `  ${JSON.stringify(c.slug)}: { src: "/images/uae/${c.slug}.webp", width: ${c.width}, height: ${c.height}, place: ${JSON.stringify(c.place)}, author: ${JSON.stringify(c.author)}, licence: ${JSON.stringify(c.licence)}, licenceUrl: ${JSON.stringify(c.licenceUrl)}, source: ${JSON.stringify(c.source)} },`,
  )
  .join("\n");
fs.writeFileSync(
  creditsFile,
  `// Generated by scripts/build-photos.mjs — do not edit by hand.\n// Placeholder photography from Wikimedia Commons; every picture keeps its author and licence.\n\nexport type Photo = { src: string; width: number; height: number; place: string; author: string; licence: string; licenceUrl: string; source: string };\n\nexport const photos = {\n${body}\n} as const satisfies Record<string, Photo>;\n\nexport type PhotoId = keyof typeof photos;\n`,
);
console.log(`\n${credits.length} photographs → public/images/uae/, credits → src/content/photos.ts`);
