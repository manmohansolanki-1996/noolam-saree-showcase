import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/women";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1000);

for (const y of [1750, 2400, 3000, 3600, 4100]) {
  await page.evaluate((t) => window.scrollTo(0, t), y);
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `/tmp/noolam-shots/arch-${y}.png` });
}

console.log("Errors:", errors.length);
for (const e of errors.slice(0, 10)) console.log(" -", e.slice(0, 300));
await browser.close();
