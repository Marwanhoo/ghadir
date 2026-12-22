// Fast health sweep (no screenshots): loads every page in both languages, scrolls through it and reports
// console errors, horizontal overflow and anything a reveal animation left hidden.
//   node scripts/qa-health.mjs <baseUrl> [--mobile]
import puppeteer from "puppeteer-core";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const base = args[0];
const mobile = args.includes("--mobile");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });

const pages = [
  "", "/about", "/profile", "/expertise", "/expertise/corporate", "/expertise/dispute-resolution", "/team", "/clients",
  "/insights", "/insights/setting-up-a-company-in-dubai", "/careers", "/contact", "/offices", "/network/uae",
  "/network/india", "/business-setup", "/privacy-policy", "/terms", "/legal-notice",
];

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});
let problems = 0;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: mobile ? 390 : 1440, height: mobile ? 844 : 900, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("intro", "1");
    } catch {}
  });
  let errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 200)));
  page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 200)));
  for (const locale of ["en", "ar"]) {
    for (const p of pages) {
      errors = [];
      const url = `${base}/${locale}${p}`;
      const res = await page.goto(url, { waitUntil: "load", timeout: 60000 });
      await new Promise((r) => setTimeout(r, 500));
      const info = await page.evaluate(async () => {
        const step = Math.round(innerHeight * 0.85);
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 70));
        }
        await new Promise((r) => setTimeout(r, 250));
        const vw = document.documentElement.clientWidth;
        const hidden = [...document.querySelectorAll("[data-reveal]:not([data-in])")].filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.left < vw && r.right > 0; // ignore rails whose cards are off to the side
        }).length;
        return { overflow: document.documentElement.scrollWidth > vw, hidden, h: document.documentElement.scrollHeight, dir: document.documentElement.dir };
      });
      const bad = res.status() >= 400 || info.overflow || errors.length > 0 || info.hidden > 0;
      if (bad) {
        problems += 1;
        console.log("!!", `/${locale}${p}`, JSON.stringify({ status: res.status(), ...info, errors: errors.slice(0, 3) }));
      }
    }
  }
  console.log(`${mobile ? "mobile" : "desktop"}: ${pages.length * 2} pages checked, ${problems} with problems`);
} finally {
  await browser.close();
}
