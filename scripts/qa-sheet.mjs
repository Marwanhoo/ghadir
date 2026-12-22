// Visual QA: capture full pages and lay each one out as a multi-column "contact sheet" so a whole page fits one image.
//   node scripts/qa-sheet.mjs <baseUrl> <outDir> <path[,path…]> [--theme dark|light] [--mobile] [--cols-h 1700] [--w 520]
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const [base, outDir, list] = args;
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? def : args[i + 1];
};
const flag = (name) => args.includes(`--${name}`);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });
const mobile = flag("mobile");
const theme = opt("theme", "light");
const colW = Number(opt("w", mobile ? 300 : 520));
const colH = Number(opt("cols-h", 1700));

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});
try {
  for (const p of list.split(",")) {
    const page = await browser.newPage();
    await page.setViewport({ width: mobile ? 390 : 1440, height: mobile ? 844 : 900, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
    await page.evaluateOnNewDocument((t) => {
      try {
        localStorage.setItem("theme", t);
        sessionStorage.setItem("intro", "1");
      } catch {}
    }, theme);
    const errors = [];
    page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 300)));
    page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 300)));
    await page.goto(base + p, { waitUntil: "networkidle2", timeout: 90000 });
    await new Promise((r) => setTimeout(r, 1200));
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.55);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 160));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 700));
    });
    const info = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
      h: document.documentElement.scrollHeight,
      hidden: document.querySelectorAll("[data-reveal]:not([data-in])").length,
    }));
    const shot = await page.screenshot({ fullPage: true });
    const scaled = await sharp(shot).resize({ width: colW }).png().toBuffer();
    const meta = await sharp(scaled).metadata();
    const cols = Math.ceil(meta.height / colH);
    const composites = [];
    for (let i = 0; i < cols; i++) {
      const top = i * colH;
      const h = Math.min(colH, meta.height - top);
      composites.push({ input: await sharp(scaled).extract({ left: 0, top, width: colW, height: h }).toBuffer(), left: i * (colW + 12), top: 0 });
    }
    const name = (p.replace(/^\//, "").replace(/\//g, "_") || "home") + (mobile ? "-m" : "") + "-" + theme;
    const file = path.join(outDir, name + ".png");
    await sharp({ create: { width: cols * (colW + 12) - 12, height: Math.min(colH, meta.height), channels: 3, background: "#ff00ff" } })
      .composite(composites)
      .png()
      .toFile(file);
    console.log(JSON.stringify({ file, height: info.h, overflowX: info.sw > info.cw, unrevealed: info.hidden, errors: errors.slice(0, 5) }));
    await page.close();
  }
} finally {
  await browser.close();
}
