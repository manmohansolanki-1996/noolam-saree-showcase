import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/women";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1000);

const positions = [0, 300, 700, 1100, 1500];
for (const y of positions) {
  await page.evaluate((t) => window.scrollTo(0, t), y);
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `/tmp/noolam-shots/hero-scroll-${y}.png` });
  console.log("captured", y);
}
await browser.close();
