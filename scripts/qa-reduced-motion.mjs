import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

for (const url of ["http://localhost:3000/", "http://localhost:3000/women", "http://localhost:3000/men", "http://localhost:3000/kids"]) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollTo(0, 2500));
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, 0));
  console.log("checked", url);
}

console.log("Errors with reduced motion enabled:", errors.length);
for (const e of errors.slice(0, 15)) console.log(" -", e.slice(0, 300));
await browser.close();
