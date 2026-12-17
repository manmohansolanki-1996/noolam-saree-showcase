import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/women";
const out = process.argv[3] || "/tmp/noolam-shots/out.png";
const width = Number(process.argv[4] || 1440);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });

// Scroll through the whole page in steps so lazy-loaded images fire their observers and load.
let last = -1;
for (let i = 0; i < 60; i++) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  const y = Math.min(i * 600, height);
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(120);
  if (y === last) break;
  last = y;
}
await page.waitForTimeout(400);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);

await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log("saved", out);
