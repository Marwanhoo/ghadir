// Visual QA for long pages: scrolls like a visitor and captures the *viewport* at each stop, then lays the
// frames out as one grid image. Unlike a full-page capture this shows what is really on screen at each
// position (pinned hero, sheets, scroll-linked motion) and has no height limit.
//   node scripts/qa-walk.mjs <baseUrl> <outDir> <path[,path…]> [--theme dark|light] [--mobile] [--w 480]
//                            [--cols 4] [--step 1] [--from 0] [--to 99999] [--settle 900]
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
const tileW = Number(opt("w", mobile ? 260 : 480));
const cols = Number(opt("cols", mobile ? 7 : 4));
const stepRatio = Number(opt("step", 1));
const from = Number(opt("from", 0));
const to = Number(opt("to", Number.MAX_SAFE_INTEGER));
const settle = Number(opt("settle", 900));
const view = { width: mobile ? 390 : 1440, height: mobile ? 844 : 900 };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});
try {
  for (const p of list.split(",")) {
    const page = await browser.newPage();
    await page.setViewport({ ...view, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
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
    await sleep(1500);

    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const step = Math.round(view.height * stepRatio);
    const frames = [];
    for (let y = from; y <= Math.min(max, to); y += step) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await sleep(settle);
      frames.push(await sharp(await page.screenshot()).resize({ width: tileW }).png().toBuffer());
      if (y < max && y + step > max && max <= to) {
        // one last frame at the very bottom
        await page.evaluate((v) => window.scrollTo(0, v), max);
        await sleep(settle);
        frames.push(await sharp(await page.screenshot()).resize({ width: tileW }).png().toBuffer());
        break;
      }
    }
    const tileH = Math.round((view.height * tileW) / view.width);
    const rows = Math.ceil(frames.length / cols);
    const gap = 8;
    const name = (p.replace(/^\//, "").replace(/\//g, "_") || "home") + (mobile ? "-m" : "") + "-" + theme;
    const file = path.join(outDir, name + ".png");
    await sharp({
      create: { width: Math.min(cols, frames.length) * (tileW + gap) - gap, height: rows * (tileH + gap) - gap, channels: 3, background: "#ff00ff" },
    })
      .composite(frames.map((input, i) => ({ input, left: (i % cols) * (tileW + gap), top: Math.floor(i / cols) * (tileH + gap) })))
      .png()
      .toFile(file);
    const info = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      unrevealed: document.querySelectorAll("[data-reveal]:not([data-in])").length,
    }));
    console.log(JSON.stringify({ file, frames: frames.length, pageHeight: max + view.height, ...info, errors: errors.slice(0, 5) }));
    await page.close();
  }
} finally {
  await browser.close();
}
