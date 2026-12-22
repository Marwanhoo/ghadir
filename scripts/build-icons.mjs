// Writes the browser icon, the home-screen icons and the social card for this design direction.
//   node scripts/build-icons.mjs
// The mark is the default logo concept ("Resolve": a tick in a ring) in the Tide colours. If the firm
// chooses another concept or direction, change MARK and the colours below and run it again.
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const NAVY = "#1f3d49";
const ICE = "#9dbbd0";
const WHITE = "#ffffff";

/** The mark on a 64 × 64 grid, same drawing as components/brand/Logos.tsx. */
const MARK = `<path d="M32 6a26 26 0 1 1 0 52a26 26 0 1 1 0-52" fill="none" stroke="${WHITE}" stroke-width="5.5"/><path d="M19.5 33.5 28.5 42.5 45.5 22" fill="none" stroke="${ICE}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`;

const icon = (size, radius, scale = 0.62) => {
  const s = (size * scale) / 64;
  const o = (size - 64 * s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${NAVY}"/><g transform="translate(${o} ${o}) scale(${s})">${MARK}</g></svg>`;
};

// browser tab icon (vector)
fs.writeFileSync(path.join(root, "src", "app", "icon.svg"), icon(512, 116) + "\n");
// home-screen icons: square, the system rounds the corners itself
await sharp(Buffer.from(icon(512, 0))).resize(180, 180).png().toFile(path.join(root, "src", "app", "apple-icon.png"));
await sharp(Buffer.from(icon(512, 0))).resize(192, 192).png().toFile(path.join(root, "public", "icon-192.png"));
await sharp(Buffer.from(icon(512, 0))).png().toFile(path.join(root, "public", "icon-512.png"));

// social card, 1200 × 630: the marina through a veil of navy, mark and name on top
const W = 1200;
const H = 630;
const photo = await sharp(path.join(root, "public", "images", "uae", "dubai-marina.webp")).resize(W, H, { fit: "cover", position: "centre" }).toBuffer();
const s = 2.6;
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${NAVY}" stop-opacity="0.96"/><stop offset="0.62" stop-color="${NAVY}" stop-opacity="0.82"/><stop offset="1" stop-color="${NAVY}" stop-opacity="0.45"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <g transform="translate(88 96) scale(${s})">${MARK}</g>
  <text x="${88 + 64 * s + 34}" y="${96 + 32 * s + 15}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="44" font-weight="700" letter-spacing="9" fill="${WHITE}">LEX RESOLVO</text>
  <text x="88" y="430" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="104" font-weight="700" letter-spacing="-4" fill="${WHITE}">Law, <tspan font-family="Georgia, serif" font-style="italic" font-weight="400" fill="${ICE}">resolved.</tspan></text>
  <text x="92" y="508" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="30" fill="${WHITE}" fill-opacity="0.82">Legal consultancy · United Arab Emirates</text>
</svg>`;
await sharp(photo).composite([{ input: Buffer.from(overlay) }]).png({ compressionLevel: 9 }).toFile(path.join(root, "public", "og.png"));
console.log("icon.svg, apple-icon.png, icon-192.png, icon-512.png, og.png written");
