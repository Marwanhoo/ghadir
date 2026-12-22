// Contact-form QA against a running dev server: country codes, attachments, the link field and delivery.
// Needs test files in a folder (a PDF, a small image, a large photo, a .txt and a fake .pdf):
//   node scripts/qa-contact.mjs <baseUrl> <outDir> <fixturesDir> [--locale ar|en] [--mobile] [--theme dark|light]
import puppeteer from "puppeteer-core";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const [base, outDir, fixtures] = args;
const locale = args.includes("--locale") ? args[args.indexOf("--locale") + 1] : "ar";
const mobile = args.includes("--mobile");
const theme = args.includes("--theme") ? args[args.indexOf("--theme") + 1] : "light";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (step, extra = {}) => console.log(JSON.stringify({ step, ...extra }));
const fx = (name) => path.resolve(fixtures, name);

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});
const errors = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: mobile ? 390 : 1440, height: mobile ? 844 : 1000, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  await page.evaluateOnNewDocument((t) => {
    try {
      localStorage.setItem("theme", t);
      sessionStorage.setItem("intro", "1");
    } catch {}
  }, theme);
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 300)));
  page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 300)));
  const tag = `${locale}${mobile ? "-m" : ""}${theme === "dark" ? "-dark" : ""}`;
  const shot = async (name) => {
    await page.evaluate(() => (document.querySelector("main form") ?? document.querySelector('main [role="status"]')).scrollIntoView({ block: "start" }));
    await page.evaluate((m) => window.scrollBy(0, m ? -90 : -110), mobile);
    await sleep(500);
    await page.screenshot({ path: path.join(outDir, `contact-${tag}-${name}.png`) });
  };
  const phone = () => page.$eval('main form input[name="phone"]', (el) => el.value);
  const country = () => page.$eval("main form select[autocomplete='tel-country-code']", (el) => el.value);
  const clear = async (selector) => {
    await page.focus(selector);
    await page.$eval(selector, (el) => el.select());
    await page.keyboard.press("Backspace");
  };
  const setNumber = async (text) => {
    await clear('main form input[data-field="phone"]');
    await page.type('main form input[data-field="phone"]', text);
  };

  await page.goto(`${base}/${locale}/contact`, { waitUntil: "networkidle2" });
  await sleep(1500);

  // 1. country codes
  const options = await page.$$eval("main form select[autocomplete='tel-country-code'] option", (els) => els.length);
  const sample = await page.$$eval("main form select[autocomplete='tel-country-code'] option", (els) => els.slice(0, 12).map((o) => o.textContent));
  log("countries", { options, sample });
  await setNumber("050 123 4567");
  log("local number", { country: await country(), phone: await phone() });
  await setNumber("+44 20 7946 0000");
  log("typed +44", { country: await country(), phone: await phone() });
  await setNumber("00201001234567");
  log("typed 0020", { country: await country(), phone: await phone() });
  await page.select("main form select[autocomplete='tel-country-code']", "SA");
  await setNumber("055 123 4567");
  log("picked SA", { country: await country(), phone: await phone(), shown: await page.$eval("main form select[autocomplete='tel-country-code']", (el) => [...el.parentElement.querySelectorAll(":scope > span")].map((n) => n.textContent).join(" ")) });

  // 2. attachments
  const input = await page.$('main form input[type="file"]');
  await input.uploadFile(fx("notes.txt"));
  await sleep(600);
  log("rejected type", { message: await page.$eval("main form [id$='attachments-error']", (el) => el.textContent).catch(() => null) });
  const pdf = fs.readdirSync(fixtures).find((f) => f.endsWith(".pdf") && !f.startsWith("fake"));
  await input.uploadFile(fx(pdf), fx("small.png"), fx("photo-large.jpg"));
  await page.waitForFunction(() => document.querySelectorAll("main form ul li button[aria-label]").length === 3, { timeout: 20000 });
  const listed = await page.$$eval("main form ul li", (els) => els.map((li) => li.innerText.replace(/\s+/g, " ").trim()));
  log("attached", { listed });
  await shot("filled");

  // 3. validation: bad link, missing name
  await page.type('main form input[name="link"]', "not a link");
  await page.click('main form button[type="submit"]');
  await sleep(500);
  log("errors", { invalid: await page.$$eval('main form [aria-invalid="true"]', (els) => els.map((el) => el.name || el.dataset.field)) });
  await shot("errors");

  // 4. a valid submission
  await clear('main form input[name="link"]');
  await page.type('main form input[name="link"]', "drive.google.com/drive/folders/abc123");
  await page.type('main form input[name="name"]', "QA Test Visitor");
  await page.type('main form input[name="email"]', "qa.test@example.com");
  await page.type('main form textarea[name="message"]', "Automated check of the contact form with attachments.");
  await page.click('main form input[name="consent"] + span');
  await page.click('main form button[type="submit"]');
  await page.waitForSelector('main [role="status"]', { timeout: 30000 });
  await sleep(1000);
  await shot("success");
  const store = path.join(root, ".data", "submissions.jsonl");
  const last = fs.existsSync(store) ? JSON.parse(fs.readFileSync(store, "utf8").trim().split("\n").pop()) : null;
  log("stored", {
    fields: last?.fields,
    files: (last?.files ?? []).map((name) => `${name} (${fs.statSync(path.join(root, ".data", "uploads", name)).size} bytes)`),
  });
} catch (e) {
  log("FAILED", { message: String(e).slice(0, 500) });
} finally {
  console.log("ERRORS:", JSON.stringify(errors.slice(0, 12)));
  await browser.close();
}
