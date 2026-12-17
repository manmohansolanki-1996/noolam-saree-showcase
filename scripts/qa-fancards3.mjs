import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/women";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(800);

const top = await page.evaluate(() => {
  const el = Array.from(document.querySelectorAll(".fan-card-wrapper"))[0];
  const rect = el.getBoundingClientRect();
  return rect.top + window.scrollY;
});
console.log("first card top (document coords):", top);

// start trigger = row-top crosses 90% of viewport height -> scrollY = top - 0.9*900
// end trigger   = row-top crosses 45% of viewport height -> scrollY = top - 0.45*900
const startY = top - 0.9 * 900;
const endY = top - 0.45 * 900;
console.log({ startY, endY });

for (const t of [0, 0.25, 0.5, 0.75, 1]) {
  const y = startY + (endY - startY) * t;
  await page.evaluate((v) => window.scrollTo(0, Math.max(0, v)), y);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `/tmp/noolam-shots/fan3-${t}.png` });
}
await browser.close();
