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

// `at` is an expression evaluated in the page; these build the common ones.
const $ = (selector) => `document.querySelector(${JSON.stringify(selector)})`;
/** Home-page sections by position: 0 hero scene, 1 statement, 2 departments, 3 how it works, 4 emirates,
 *  5 numbers, 6 app, 7 partners, 8 insights, 9 closing. */
const home = (n) => `document.querySelectorAll("main section")[${n}]`;

/**
 * name      file name in docs/screenshots
 * path      page to open
 * identity  identity direction to apply first: "tide" (default), "dune", "oasis", "signal"
 * logo      logo concept to apply first (default "resolve")
 * at, dy    element to bring to the top of the screen, and how far past it (negative: leave room above)
 * do        interactions before the capture: ["hover", selector], ["click", selector],
 *           ["select", selector, optionIndex]
 */
const SHOTS = [
  // — home page, top to bottom
  { name: "home-en", path: "/en" },
  { name: "home-ar", path: "/ar" },
  { name: "home-fr", path: "/fr" },
  { name: "home-gate", path: "/en", at: home(0), dy: 1650 },
  { name: "home-departments", path: "/en", at: home(2), dy: 250 },
  { name: "home-how", path: "/en", at: home(3), dy: 420 },
  { name: "home-emirates", path: "/en", at: home(4), dy: 50 },
  { name: "home-app", path: "/en", at: home(6), dy: -70 },
  { name: "mega-menu", path: "/en", do: [["hover", "header nav a[aria-expanded]"]] },

  // — inner pages
  { name: "department", path: "/en/services/company-formation" },
  { name: "booking", path: "/en/book?dept=company-formation&service=free-zone" },
  { name: "booking-ar", path: "/ar/book?dept=banking-finance-tax" },

  // — the same site in the other identity directions
  { name: "identity-dune", path: "/en", identity: "dune", logo: "gate" },
  { name: "identity-oasis", path: "/en", identity: "oasis", logo: "equilibrium" },
  { name: "identity-signal", path: "/ar", identity: "signal", logo: "lastword" },

  // — the presentation studio
  { name: "studio-panel", path: "/en/studio", do: [["click", "button[aria-haspopup='dialog']"]] },
  { name: "studio-logo", path: "/en/studio/logo", at: $("#gate"), dy: -110 },
  { name: "studio-logos", path: "/en/studio/logo", at: $('a[href="#resolve"]'), dy: -330 },
  { name: "studio-identity", path: "/en/studio/identity", at: $("#dune"), dy: -100 },
  { name: "studio-plan", path: "/en/studio/plan", at: $("main aside"), dy: -330 },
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
    const device = DESKTOP;
    const page = await browser.newPage();
    try {
      await page.setViewport(device.viewport);
      // the identity and logo chosen in the studio, and "the opening curtain has already played"
      await page.evaluateOnNewDocument(
        (identity, logo) => {
          try {
            localStorage.setItem("lr-identity", identity);
            localStorage.setItem("lr-logo", logo);
            sessionStorage.setItem("intro", "1");
          } catch {}
        },
        shot.identity ?? "tide",
        shot.logo ?? "resolve",
      );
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
