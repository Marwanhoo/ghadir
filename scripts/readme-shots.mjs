// Captures the screenshots shown in README.md into docs/screenshots/.
//
//   npm run build && npm start                       (in another terminal)
//   node scripts/readme-shots.mjs [baseUrl] [--only name[,name…]] [--out dir]
//
// baseUrl defaults to http://localhost:3000. Needs `npm i --no-save puppeteer-core` and uses the installed
// Google Chrome, like the qa-* helpers. Shoot the production build: the dev server adds its own overlay.
// A new picture also needs a line in README.md; a removed one should be deleted from docs/screenshots/.
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? def : args[i + 1];
};
const base = (args[0] && !args[0].startsWith("--") ? args[0] : "http://localhost:3000").replace(/\/$/, "");
const only = opt("only", null)?.split(",");

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.resolve(root, opt("out", "docs/screenshots"));
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

// Captured at twice the density and scaled down, so text stays crisp at the size GitHub shows it.
const DESKTOP = { viewport: { width: 1440, height: 900, deviceScaleFactor: 2 }, width: 1600 };
const PHONE = { viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, width: 780 };

// `at` is an expression evaluated in the page; these build the common ones.
const $ = (selector) => `document.querySelector(${JSON.stringify(selector)})`;
/** Home-page sections carry no ids, so they are addressed by position: 0 hero, 1 intro, 2 practice areas,
 *  3 commitments, 4 business setup, 5 founder, 6 reviews, 7 network, 8 partners, 9 engagement, 10 FAQ, 11 closing. */
const home = (n) => `document.querySelectorAll("main section")[${n}]`;

/**
 * name    file name in docs/screenshots
 * path    page to open
 * theme   "light" (default) or "dark"
 * phone   capture at phone size
 * at, dy  element to bring to the top of the screen, and how far past it (negative: leave room above)
 * do      interactions before the capture: ["hover", selector], ["click", selector],
 *         ["select", selector, optionIndex]
 */
const SHOTS = [
  // — home page, top to bottom
  { name: "home-en", path: "/en" },
  { name: "home-ar", path: "/ar" },
  { name: "home-band", path: "/en", at: $(".marquee"), dy: -470 },
  { name: "home-band-ar", path: "/ar", at: $(".marquee"), dy: -470 },
  { name: "home-practice", path: "/en", at: home(2), dy: 60 },
  { name: "home-practice-dark", path: "/en", theme: "dark", at: home(2), dy: 60 },
  { name: "home-commitments", path: "/en", at: home(3), dy: -20 },
  { name: "home-network", path: "/en", at: home(7), dy: 0 },
  { name: "home-partners", path: "/en", at: home(8), dy: 40 },
  { name: "home-engagement", path: "/en", at: home(9), dy: 40 },
  { name: "home-closing", path: "/en", at: home(11), dy: 0 },
  { name: "mega-menu", path: "/en", do: [["hover", "header nav a[aria-expanded]"]] },

  // — inner pages
  { name: "expertise-detail", path: "/en/expertise/banking-finance" },
  { name: "profile", path: "/en/profile", at: $("#vision"), dy: -260 },
  { name: "profile-ar", path: "/ar/profile", at: $("#vision"), dy: -260 },
  { name: "contact", path: "/en/contact", at: $("main form"), dy: -270 },
  {
    name: "planner",
    path: "/en/business-setup",
    at: $("main form"),
    dy: -130,
    do: [
      ["select", "main form select", 1],
      ["click", "main form button[type='submit']"],
    ],
  },

  // — phone
  { name: "phone-home", path: "/en", phone: true },
  { name: "phone-menu", path: "/en", phone: true, do: [["click", "header button[aria-controls='mobile-menu']"]] },
  { name: "phone-dock-ar-dark", path: "/ar", phone: true, theme: "dark", at: home(1), dy: 700 },
  { name: "phone-profile", path: "/en/profile", phone: true, at: $("#who"), dy: -90 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--no-default-browser-check", "--disable-extensions"],
});

let failed = 0;
try {
  for (const shot of SHOTS) {
    if (only && !only.includes(shot.name)) continue;
    const device = shot.phone ? PHONE : DESKTOP;
    const page = await browser.newPage();
    try {
      await page.setViewport(device.viewport);
      // the visitor's saved theme, and "the opening logo animation has already played"
      await page.evaluateOnNewDocument((theme) => {
        try {
          localStorage.setItem("theme", theme);
          sessionStorage.setItem("intro", "1");
        } catch {}
      }, shot.theme ?? "light");
      await page.goto(base + shot.path, { waitUntil: "networkidle2", timeout: 90000 });
      await page.evaluate(() => document.fonts.ready);

      if (shot.at) {
        // walk the page once so every scroll reveal has fired, lazy images are in and counters have finished
        await page.evaluate(async () => {
          const step = Math.round(innerHeight * 0.7);
          for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
            scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 120));
          }
        });
        const y = await page.evaluate(
          (expr, dy) => {
            const el = (0, eval)(expr);
            return el ? Math.round(el.getBoundingClientRect().top + scrollY + dy) : null;
          },
          shot.at,
          shot.dy ?? 0,
        );
        if (y === null) throw new Error(`nothing matches ${shot.at}`);
        await page.evaluate((v) => scrollTo(0, v), y);
        await sleep(1400);
      } else {
        await sleep(1700); // the page's own entrance animations
      }

      for (const [action, selector, value] of shot.do ?? []) {
        if (action === "hover") await page.hover(selector);
        if (action === "click") await page.click(selector);
        if (action === "select") {
          const option = await page.$eval(selector, (el, i) => el.options[i].value, value);
          await page.select(selector, option);
        }
        await sleep(900);
      }
      await sleep(900);

      // pictures that are on screen must be decoded before the capture (never wait on one that will not load)
      await page.evaluate(() =>
        Promise.race([
          Promise.all(
            [...document.images]
              .filter((img) => {
                const r = img.getBoundingClientRect();
                return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
              })
              .map((img) => img.decode().catch(() => {})),
          ),
          new Promise((r) => setTimeout(r, 4000)),
        ]),
      );

      const file = path.join(outDir, `${shot.name}.webp`);
      await sharp(await page.screenshot({ type: "png" }))
        .resize({ width: device.width })
        .webp({ quality: 88, smartSubsample: true, effort: 6 })
        .toFile(file);
      console.log(`${shot.name.padEnd(22)} ${(fs.statSync(file).size / 1024).toFixed(0).padStart(4)} KB`);
    } catch (error) {
      failed += 1;
      console.error(`${shot.name.padEnd(22)} FAILED: ${error.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
