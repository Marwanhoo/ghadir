// Drives the booking flow like a visitor — department, service, format, time, details, confirm — and lays
// the six steps and the confirmation out as one image. Fails loudly if a step cannot be completed.
// Needs: npm i --no-save puppeteer-core
//   node scripts/qa-booking.mjs <baseUrl> <out.png> [locale=en]
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const [base, out, locale = "en"] = process.argv.slice(2);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const W = 1440;
const H = 900;

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});

const frames = [];
const errors = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("intro", "1");
    } catch {}
  });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 300)));
  page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 300)));
  await page.goto(`${base}/${locale}/book`, { waitUntil: "networkidle2", timeout: 90000 });
  await sleep(1800);

  const snap = async (label) => {
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(900);
    frames.push({ label, buffer: await page.screenshot({ type: "png" }) });
  };
  /** Clicks the n-th element matching the selector inside the step panel. */
  const clickIn = async (selector, index = 0) => {
    const handles = await page.$$(selector);
    if (!handles[index]) throw new Error(`nothing to click: ${selector} [${index}]`);
    await handles[index].evaluate((el) => el.scrollIntoView({ block: "center" }));
    await handles[index].click();
    await sleep(700);
  };
  const next = () => clickIn("main .btn.btn--plain:not(.btn--ghost)");
  const panel = "main .col-span-8 .rounded-card";

  await snap("1 department");
  await clickIn(`${panel} button[aria-pressed]`, 0); // first department → moves to services
  await snap("2 service");
  await clickIn(`${panel} button[aria-pressed]`, 1); // second service → moves to format
  await snap("3 format");
  await clickIn(`${panel} button[aria-pressed]`, 2); // the 60-minute session
  await next();
  // first open day, then the first free slot
  const days = await page.$$(`${panel} .no-scrollbar button:not([disabled])`);
  if (!days.length) throw new Error("no open day in the calendar");
  await days[Math.min(1, days.length - 1)].click();
  await sleep(700);
  await clickIn(`${panel} .grid-cols-6 button:not([disabled])`, 2);
  await snap("4 time");
  await next();
  await page.type("#bk-name", "Sara Ahmed");
  await page.type("#bk-company", "Nexa Trading LLC");
  await page.type("#bk-email", "sara@example.com");
  await page.type("#bk-phone", "50 123 4567");
  await page.type("#bk-brief", "We are opening a trading company and need to choose between mainland and a free zone.");
  await page.click(`${panel} input[type=checkbox]`);
  await snap("5 details");
  await next();
  await snap("6 review");
  await clickIn("main .btn.btn--accent"); // confirm
  await sleep(1600);
  await snap("confirmation");

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("lr-bookings") ?? "[]"));
  const cols = 4;
  const TW = 720;
  const TH = Math.round((TW * H) / W);
  const tiles = await Promise.all(
    frames.map(async (f) =>
      sharp(f.buffer)
        .resize(TW, TH)
        .composite([
          {
            input: Buffer.from(
              `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="34"><rect width="${TW}" height="34" fill="#000" opacity="0.72"/><text x="12" y="23" font-family="Helvetica" font-size="17" font-weight="700" fill="#fff">${f.label}</text></svg>`,
            ),
            left: 0,
            top: TH - 34,
          },
        ])
        .toBuffer(),
    ),
  );
  const rows = Math.ceil(tiles.length / cols);
  await sharp({ create: { width: TW * cols, height: TH * rows, channels: 3, background: "#ff00ff" } })
    .composite(tiles.map((input, i) => ({ input, left: (i % cols) * TW, top: Math.floor(i / cols) * TH })))
    .png()
    .toFile(out);
  console.log(JSON.stringify({ out, steps: frames.length, storedBookings: stored.length, reference: stored[0]?.ref, total: stored[0]?.total, errors }));
} catch (e) {
  console.log(JSON.stringify({ failed: String(e.message), steps: frames.map((f) => f.label), errors }));
  process.exitCode = 1;
} finally {
  await browser.close();
}
