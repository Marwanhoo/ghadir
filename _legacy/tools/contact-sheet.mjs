// Build a labelled contact sheet from a list of images.
// Usage: node _legacy/tools/contact-sheet.mjs <out.png> <cellW> <cellH> <cols> <img...>
import sharp from "sharp";
import path from "node:path";

const [out, cw, ch, cols, ...files] = process.argv.slice(2);
const cellW = Number(cw), cellH = Number(ch), nCols = Number(cols);
const label = 22;
const rows = Math.ceil(files.length / nCols);
const composites = [];
for (let i = 0; i < files.length; i++) {
  const f = files[i];
  const x = (i % nCols) * cellW, y = Math.floor(i / nCols) * (cellH + label);
  try {
    const buf = await sharp(f)
      .resize(cellW - 8, cellH - 8, { fit: "contain", background: "#dddddd" })
      .flatten({ background: "#dddddd" })
      .png()
      .toBuffer();
    composites.push({ input: buf, left: x + 4, top: y + 4 });
  } catch (e) {
    console.error("skip", f, e.message);
  }
  const name = path.basename(path.dirname(f)).slice(0, Math.floor(cellW / 7));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${cellW}" height="${label}"><text x="4" y="15" font-family="Helvetica" font-size="12" fill="#111">${name.replace(/&/g, "&amp;")}</text></svg>`;
  composites.push({ input: Buffer.from(svg), left: x, top: y + cellH });
}
await sharp({ create: { width: nCols * cellW, height: rows * (cellH + label), channels: 3, background: "#ffffff" } })
  .composite(composites)
  .png()
  .toFile(out);
console.log("wrote", out);
