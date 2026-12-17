import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

for (const url of ["http://localhost:3000/", "http://localhost:3000/women", "http://localhost:3000/men", "http://localhost:3000/kids"]) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  for (const y of [500, 1500, 2500, 3500]) {
    await page.evaluate((t) => window.scrollTo(0, t), y);
    await page.waitForTimeout(400);
  }
  const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  console.log(url, "horizontal overflow:", overflowX);
}

console.log("Errors on mobile:", errors.length);
for (const e of errors.slice(0, 15)) console.log(" -", e.slice(0, 300));
await browser.close();
