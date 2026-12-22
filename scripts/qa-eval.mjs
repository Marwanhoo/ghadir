// Debug helper: load a page in the installed Chrome, optionally scroll, and print the result of an expression.
//   node scripts/qa-eval.mjs <url> "<js expression>" [--w 1440] [--h 900] [--y 1200] [--walk] [--wait 1500] [--mobile]
import puppeteer from "puppeteer-core";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const [url, expression] = args;
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? def : args[i + 1];
};
const flag = (name) => args.includes(`--${name}`);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });
const mobile = flag("mobile");

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: Number(opt("w", mobile ? 390 : 1440)), height: Number(opt("h", mobile ? 844 : 900)), deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 400)));
  await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, Number(opt("wait", 1500))));
  if (flag("walk")) {
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 140));
      }
    });
  }
  const y = opt("y", null);
  if (y !== null) {
    await page.evaluate((v) => window.scrollTo(0, Number(v)), y);
    await new Promise((r) => setTimeout(r, 900));
  }
  const result = await page.evaluate(expression);
  console.log(JSON.stringify(result, null, 1));
  if (errors.length) console.log("ERRORS:", JSON.stringify(errors.slice(0, 10), null, 1));
} finally {
  await browser.close();
}
