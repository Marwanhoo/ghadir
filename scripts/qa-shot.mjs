// Visual QA helper: captures screenshots of local pages with the installed Google Chrome.
// Requires `npm i --no-save puppeteer-core` (kept out of package.json on purpose).
//
//   node scripts/qa-shot.mjs <url> <out.png> [--w 1440] [--h 900] [--full] [--mobile]
//                            [--theme dark|light] [--wait 1200] [--scroll] [--y 1200]
//                            [--reduced] [--click "<selector>"] [--hover "<selector>"]
import puppeteer from "puppeteer-core";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const url = args[0];
const out = args[1];
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? def : args[i + 1];
};
const flag = (name) => args.includes(`--${name}`);

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });

const mobile = flag("mobile");
const width = Number(opt("w", mobile ? 390 : 1440));
const height = Number(opt("h", mobile ? 844 : 900));

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--no-default-browser-check", "--disable-extensions"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  if (flag("reduced")) await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  const theme = opt("theme", null);
  if (theme) {
    await page.evaluateOnNewDocument((t) => {
      try {
        localStorage.setItem("theme", t);
      } catch {}
    }, theme);
  }
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("console: " + m.text().slice(0, 300));
  });
  await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, Number(opt("wait", 1200))));

  if (flag("scroll") || flag("full")) {
    // walk the page so scroll-triggered reveals fire, then return to the top
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      const max = () => document.documentElement.scrollHeight;
      for (let y = 0; y < max(); y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 140));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));
    });
  }
  const y = opt("y", null);
  if (y !== null) {
    await page.evaluate((v) => window.scrollTo(0, Number(v)), y);
    await new Promise((r) => setTimeout(r, 900));
  }
  const hover = opt("hover", null);
  if (hover) {
    await page.hover(hover);
    await new Promise((r) => setTimeout(r, 700));
  }
  const click = opt("click", null);
  if (click) {
    await page.click(click);
    await new Promise((r) => setTimeout(r, 900));
  }
  await page.screenshot({ path: out, fullPage: flag("full") });
  const info = await page.evaluate(() => ({
    title: document.title,
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    theme: document.documentElement.dataset.theme,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
  }));
  console.log(JSON.stringify({ out, ...info, overflowX: info.scrollWidth > info.clientWidth, errors: errors.slice(0, 8) }));
} finally {
  await browser.close();
}
