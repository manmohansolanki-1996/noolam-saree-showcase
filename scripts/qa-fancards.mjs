import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/women";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(800);

// Find the fan card section's offset by locating its heading text, then compute scroll positions around it.
const el = await page.locator("text=Tilt a card").first();
await el.scrollIntoViewIfNeeded();
const box = await el.boundingBox();
const baseY = await page.evaluate(() => window.scrollY);
console.log("scrolled near fan section, y=", baseY);

for (const delta of [-300, 0, 200, 500]) {
  await page.evaluate((t) => window.scrollTo(0, t), baseY + delta);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `/tmp/noolam-shots/fan-${delta}.png` });
}

console.log("Errors:", errors.length);
for (const e of errors.slice(0, 10)) console.log(" -", e.slice(0, 300));
await browser.close();
