// Loads a running copy of the site at several widths, saves screenshots and reports layout or console problems.
// Usage: node scripts/check.mjs <url> <output folder>
import { chromium } from "playwright-core";

const [url = "http://localhost:4173", out = "/tmp/shots"] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome" });
const sizes = { desktop: [1440, 900], laptop: [1200, 760], tablet: [820, 1180], mobile: [390, 844], small: [340, 640] };

await Promise.all(
  Object.entries(sizes).map(async ([name, [width, height]]) => {
    const page = await browser.newPage({ viewport: { width, height } });
    const problems = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(String(e)));
    page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `${out}/${name}-top.png` });
    await page.addStyleTag({ content: ".header{position:static!important}" });
    await page.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
    await page.waitForTimeout(500);
    const report = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const scroller = (el) => el.closest(".screens, .sr-only, .skip");
      return {
        overflow: document.documentElement.scrollWidth - w,
        outside: [...document.querySelectorAll("body *")].filter((e) => !scroller(e) && e.getBoundingClientRect().right > w + 1).map((e) => e.tagName + "." + e.className).slice(0, 5),
        brokenImages: [...document.images].filter((i) => !i.naturalWidth).length,
        smallTargets: [...document.querySelectorAll("a, button")].filter((e) => e.offsetHeight && e.getBoundingClientRect().height < 24).map((e) => e.textContent).slice(0, 8),
      };
    });
    await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
    console.log(name, JSON.stringify({ ...report, problems }));
    await page.close();
  }),
);
await browser.close();
