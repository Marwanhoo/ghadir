// Exports a brand kit for each identity direction, in the shape of the kit the firm already uses
// (logo files, an identity sheet and a design-tokens.css):
//
//   brand-kit/<direction>/design-tokens.css
//   brand-kit/<direction>/Identity-Sheet.png
//   brand-kit/<direction>/logo/<concept>-{color,brand,black,white}.png      lock-up, transparent
//   brand-kit/<direction>/mark/<concept>-{color,brand,black,white}.png      symbol alone, transparent
//
// The pictures are taken from the running site, so they are exactly what the studio shows.
//   npm run build && npm start                         (in another terminal)
//   node scripts/build-brand-kit.mjs [baseUrl]         needs: npm i --no-save puppeteer-core
// baseUrl defaults to http://localhost:3000. The folder is not committed: run this to refresh it.
import puppeteer from "puppeteer-core";
import path from "node:path";
import fs from "node:fs";
import { identities, logoIds } from "../src/content/identities.ts";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "brand-kit");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** How each colour variant sets the three logo colours; null leaves the direction's own colours. */
const VARIANTS = {
  color: null,
  brand: { a: "var(--c-brand)", b: "var(--c-brand)", c: "var(--c-brand)", paper: "#ffffff" },
  black: { a: "#121212", b: "#121212", c: "#121212", paper: "#ffffff" },
  white: { a: "#ffffff", b: "#ffffff", c: "#ffffff", paper: "var(--c-brand)" },
};

function tokenFile(identity) {
  return [
    `/* Lex Resolvo — Design Tokens · "${identity.name.en}" direction */`,
    ":root {",
    "  /* Colors */",
    ...identity.palette.map((c) => `  --color-${slug(c.name)}: ${c.hex};  /* ${c.name} — ${c.role.en} */`),
    "  /* Typography */",
    `  --font-display: '${identity.type.display}';`,
    `  --font-text: '${identity.type.text.split(" · ")[0]}';`,
    `  --font-ar-display: '${identity.type.arabicDisplay}';`,
    `  --font-ar-text: '${identity.type.arabicText}';`,
    "}",
    "",
  ].join("\n");
}

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});

let files = 0;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 3 });
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("intro", "1");
    } catch {}
  });

  /* ---------- logos: taken from the logo lab, with everything around them made transparent ---------- */
  await page.goto(`${base}/en/studio/logo`, { waitUntil: "networkidle2", timeout: 90000 });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({
    content: `*{animation:none!important;transition:none!important}
      [data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}
      html,body,main,section,div,figure,a{background:transparent!important;box-shadow:none!important}
      .dot-grid{background-image:none!important}
      a[href^="#"]>span:last-child{visibility:hidden!important}`,
  });

  for (const identity of identities) {
    const dir = path.join(outDir, identity.id);
    fs.mkdirSync(path.join(dir, "logo"), { recursive: true });
    fs.mkdirSync(path.join(dir, "mark"), { recursive: true });
    fs.writeFileSync(path.join(dir, "design-tokens.css"), tokenFile(identity));
    files += 1;

    await page.evaluate((id) => {
      document.documentElement.dataset.identity = id;
    }, identity.id);
    await page.evaluate(() => document.fonts.ready);
    await sleep(700);

    for (const logo of logoIds) {
      const lockup = await page.$(`section#${logo} [role="img"]`);
      const mark = await page.$(`a[href="#${logo}"] svg.lg`);
      if (!lockup || !mark) throw new Error(`logo not found on the page: ${logo}`);
      await mark.evaluate((el, wide) => {
        el.style.height = wide ? "auto" : "240px";
        el.style.width = wide ? "520px" : "auto";
      }, logo === "meezan");
      for (const [variant, colours] of Object.entries(VARIANTS)) {
        for (const [kind, handle] of [
          ["logo", lockup],
          ["mark", mark],
        ]) {
          await handle.evaluate((el, c) => {
            for (const key of ["a", "b", "c", "paper"]) {
              if (c) el.style.setProperty(`--logo-${key}`, c[key]);
              else el.style.removeProperty(`--logo-${key}`);
            }
          }, colours);
          await handle.evaluate((el) => el.scrollIntoView({ block: "center" }));
          await sleep(60);
          await handle.screenshot({ path: path.join(dir, kind, `${logo}-${variant}.png`), omitBackground: true });
          files += 1;
        }
      }
    }
    console.log(`${identity.id}: logos done`);
  }

  /* ---------- identity sheets: each one as it appears in the studio ---------- */
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto(`${base}/en/studio/identity`, { waitUntil: "networkidle2", timeout: 90000 });
  await page.addStyleTag({ content: `*{animation:none!important;transition:none!important}[data-reveal]{opacity:1!important;transform:none!important}details>summary{display:none!important}` });
  // walk the page once so every picture has loaded
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    await document.fonts.ready;
  });
  for (const identity of identities) {
    const sheet = await page.$(`section[data-identity="${identity.id}"]`);
    if (!sheet) throw new Error(`sheet not found: ${identity.id}`);
    await sheet.evaluate((el) => el.scrollIntoView({ block: "start" }));
    await sleep(900);
    await sheet.screenshot({ path: path.join(outDir, identity.id, "Identity-Sheet.png") });
    files += 1;
  }

  fs.writeFileSync(
    path.join(outDir, "README.txt"),
    [
      "Lex Resolvo — brand kit (proposal)",
      "",
      "One folder per identity direction: tide, dune, oasis, signal.",
      "  design-tokens.css   colours and typefaces of the direction",
      "  Identity-Sheet.png  the direction on one sheet: logo, colours, type, in use",
      "  logo/               lock-ups (symbol + name) of the six logo concepts, transparent PNG",
      "  mark/               the symbols alone",
      "Variants: -color (the direction's colours), -brand (single brand colour), -black, -white.",
      "",
      "Concepts: resolve, gate, thread, equilibrium, lastword, meezan (the current logo).",
      "Generated by scripts/build-brand-kit.mjs from the website's studio. These are concepts for",
      "review: the chosen one still needs final artwork (vector master files, clear-space rules).",
      "",
    ].join("\n"),
  );
  console.log(`${files} files → brand-kit/`);
} finally {
  await browser.close();
}
