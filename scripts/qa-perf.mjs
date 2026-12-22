// Scroll-smoothness check: scrolls a page from top to bottom the way a visitor would (mouse wheel on
// desktop, touch gesture on mobile) and reports how evenly frames were produced.
//   node scripts/qa-perf.mjs <url> [--mobile] [--cpu 4] [--seconds 9]
import puppeteer from "puppeteer-core";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const url = args[0];
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? def : args[i + 1];
};
const mobile = args.includes("--mobile");
const cpu = Number(opt("cpu", 1));
const seconds = Number(opt("seconds", 9));
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const profile = path.join(root, ".qa", "chrome-profile");
fs.mkdirSync(profile, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: profile,
  args: ["--hide-scrollbars", "--no-first-run", "--disable-extensions"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: mobile ? 390 : 1440, height: mobile ? 844 : 900, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("intro", "1");
    } catch {}
  });
  const client = await page.createCDPSession();
  await page.goto(url, { waitUntil: "load", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2500));
  if (cpu > 1) await client.send("Emulation.setCPUThrottlingRate", { rate: cpu });

  await page.evaluate(() => {
    window.__f = [];
    window.__long = [];
    let last = performance.now();
    const tick = (t) => {
      window.__f.push(t - last);
      last = t;
      window.__raf = requestAnimationFrame(tick);
    };
    window.__raf = requestAnimationFrame(tick);
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          window.__long.push(Math.round(e.duration));
          (window.__detail ||= []).push({
            ms: Math.round(e.duration),
            atScroll: Math.round(scrollY),
            render: Math.round(e.duration - (e.renderStart ? e.renderStart - e.startTime : e.duration)),
            layout: e.styleAndLayoutStart ? Math.round(e.startTime + e.duration - e.styleAndLayoutStart) : 0,
            scripts: (e.scripts || []).map((sc) => `${sc.invokerType}:${(sc.invoker || "").slice(0, 60)} ${Math.round(sc.duration)}ms ${(sc.sourceFunctionName || "").slice(0, 40)} ${(sc.sourceURL || "").split("/").pop().slice(0, 40)}`).slice(0, 4),
          });
        }
      }).observe({ type: "long-animation-frame", buffered: false });
    } catch {}
  });

  const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const started = Date.now();
  if (mobile) {
    // real touch-scroll gestures (compositor-driven), a screen and a half at a time
    while (Date.now() - started < seconds * 1000) {
      await client.send("Input.synthesizeScrollGesture", { x: 195, y: 600, yDistance: -1100, speed: 1800, gestureSourceType: "touch" });
    }
  } else {
    await page.mouse.move(720, 450);
    const step = Math.max(60, Math.round(height / (seconds * 60)));
    while (Date.now() - started < seconds * 1000) {
      await page.mouse.wheel({ deltaY: step });
      await new Promise((r) => setTimeout(r, 16));
    }
  }
  await new Promise((r) => setTimeout(r, 600));

  const result = await page.evaluate(() => {
    cancelAnimationFrame(window.__raf);
    const f = window.__f.slice(5).sort((a, b) => a - b);
    const q = (p) => f[Math.min(f.length - 1, Math.floor(f.length * p))];
    const sum = f.reduce((a, b) => a + b, 0);
    return {
      frames: f.length,
      fps: Math.round((f.length / sum) * 1000),
      p50: +q(0.5).toFixed(1),
      p95: +q(0.95).toFixed(1),
      p99: +q(0.99).toFixed(1),
      max: +f[f.length - 1].toFixed(1),
      over20ms: f.filter((d) => d > 20).length,
      over34ms: f.filter((d) => d > 34).length,
      over50ms: f.filter((d) => d > 50).length,
      longFrames: window.__long.length,
      longestLongFrame: Math.max(0, ...window.__long),
      detail: window.__detail || [],
      scrolledTo: Math.round(scrollY),
    };
  });
  console.log(JSON.stringify({ url: url.replace(/^https?:\/\/[^/]+/, ""), mode: mobile ? "mobile" : "desktop", cpu: `${cpu}x`, pageHeight: height, ...result }));
} finally {
  await browser.close();
}
