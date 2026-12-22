// Captures frames of the first-visit intro (logo settling into balance, then the curtain lifting).
//   node scripts/qa-intro.mjs <url> <out.png>
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const [url, out] = process.argv.slice(2);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 750 });
  const start = Date.now();
  await page.goto(url, { waitUntil: "domcontentloaded" });
  const frames = [];
  for (const at of [150, 500, 900, 1300, 1800, 2300, 3200, 4200]) {
    const wait = at - (Date.now() - start);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    frames.push({ at: Date.now() - start, buf: await sharp(await page.screenshot()).resize({ width: 480 }).toBuffer() });
  }
  await sharp({ create: { width: 4 * 490 - 10, height: 2 * 310 - 10, channels: 3, background: "#ff00ff" } })
    .composite(frames.map((f, i) => ({ input: f.buf, left: (i % 4) * 490, top: Math.floor(i / 4) * 310 })))
    .png()
    .toFile(out);
  console.log("frames at ms:", frames.map((f) => f.at).join(", "), "| data-intro:", await page.evaluate(() => document.documentElement.dataset.intro));
} finally {
  await browser.close();
}
