// Interaction QA against a running server: header states, mega menu, hover preview, theme toggle,
// client navigation, the contact form and the setup planner. Saves a screenshot per step.
//   node scripts/qa-flows.mjs <baseUrl> <outDir> [--locale en|ar]
import puppeteer from "puppeteer-core";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const [base, outDir] = args;
const locale = args.includes("--locale") ? args[args.indexOf("--locale") + 1] : "en";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (step, extra = {}) => console.log(JSON.stringify({ step, ...extra }));

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});
const errors = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.evaluateOnNewDocument(() => {
    try {
      localStorage.setItem("theme", "light");
      sessionStorage.setItem("intro", "1");
    } catch {}
  });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 300)));
  page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 300)));
  const shot = (name) => page.screenshot({ path: path.join(outDir, `${locale}-${name}.png`) });

  // 1. header: solid state after scrolling, then mega menu
  await page.goto(`${base}/${locale}`, { waitUntil: "networkidle2" });
  await sleep(1500);
  await page.evaluate(() => window.scrollTo(0, 700));
  await sleep(500);
  await page.evaluate(() => window.scrollTo(0, 640)); // scroll up a touch so the header slides back in
  await sleep(900);
  await page.hover('header nav a[aria-expanded]');
  await sleep(900);
  await shot("1-mega");
  log("mega", { open: await page.evaluate(() => document.querySelector("header nav a[aria-expanded]")?.getAttribute("aria-expanded")) });

  // 2. practice index hover preview
  await page.mouse.move(10, 400);
  await sleep(400);
  const row = await page.$('main section ul li a[href*="/expertise/"]');
  await row.scrollIntoView();
  await page.evaluate(() => window.scrollBy(0, -300));
  await sleep(900);
  const box = await row.boundingBox();
  await page.mouse.move(box.x + 260, box.y + box.height / 2, { steps: 12 });
  await sleep(1200);
  await shot("2-preview");

  // 3. theme toggle
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(700);
  await page.click("header button.group");
  await sleep(1300);
  await shot("3-theme-dark");
  log("theme", { theme: await page.evaluate(() => document.documentElement.dataset.theme) });
  await page.click("header button.group");
  await sleep(1000);

  // 4. client-side navigation (view transition) to the contact page
  await page.click(`header nav a[href="/${locale}/contact"]`);
  await page.waitForFunction((l) => location.pathname === `/${l}/contact`, {}, locale);
  await sleep(1600);
  await shot("4-contact");
  log("navigate", { path: await page.evaluate(() => location.pathname), title: await page.title() });

  // 5. contact form: validation errors, then a valid submission
  await page.click('main form button[type="submit"]');
  await sleep(600);
  const invalid = await page.evaluate(() => document.querySelectorAll('main form [aria-invalid="true"]').length);
  await shot("5-contact-errors");
  await page.type('main form input[name="name"]', "QA Test Visitor");
  await page.type('main form input[name="email"]', "qa.test@example.com");
  await page.type('main form input[data-field="phone"]', "050 000 0000");
  await page.type('main form textarea[name="message"]', "Automated check of the contact form.");
  await page.click('main form input[name="consent"] + span');
  await page.click('main form button[type="submit"]');
  await page.waitForSelector('main [role="status"]', { timeout: 15000 });
  await sleep(1200);
  await shot("6-contact-success");
  log("contact", { invalidFieldsOnEmptySubmit: invalid, success: true });

  // 6. setup planner end to end
  await page.goto(`${base}/${locale}/business-setup#planner`, { waitUntil: "networkidle2" });
  await sleep(1500);
  const planner = "#planner form";
  await page.select(`${planner} select`, await page.evaluate(() => document.querySelector("#planner form select").options[9].value));
  await page.click(`${planner} button[type="submit"]`);
  for (let i = 0; i < 4; i++) {
    await sleep(1600); // selection registers → auto-advance → step transition
    if (i === 1) await shot("7-planner-options");
    await page.click(`${planner} [role="radiogroup"] label`);
  }
  await sleep(1600);
  await page.type(`${planner} input[type="text"]:not([name="website"])`, "Falcon Trading"); // skip the honeypot field
  await page.click(`${planner} button[type="submit"]`);
  await sleep(1300);
  await page.type(`${planner} input[name="name"]`, "QA Planner Visitor");
  await page.type(`${planner} input[name="email"]`, "qa.planner@example.com");
  await shot("8-planner-contact");
  await page.click(`${planner} button[type="submit"]`);
  await page.waitForSelector('#planner [role="status"]', { timeout: 15000 });
  await sleep(1200);
  await shot("9-planner-success");
  log("planner", { success: true });
} catch (e) {
  log("FAILED", { message: String(e).slice(0, 400) });
} finally {
  console.log("ERRORS:", JSON.stringify(errors.slice(0, 12)));
  await browser.close();
}
