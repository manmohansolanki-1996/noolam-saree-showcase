import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/women";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(800);

const box = await page.evaluate(() => {
  const el = Array.from(document.querySelectorAll("*")).find((e) => e.textContent?.trim() === "Tilt a card, press it, discover the silk.");
  const row = el?.closest("section")?.querySelector(".fan-card-wrapper")?.parentElement;
  const rect = row?.getBoundingClientRect();
  return rect ? { top: rect.top + window.scrollY, height: rect.height } : null;
});
console.log("row box:", box);

if (box) {
  for (const frac of [0.0, 0.3, 0.6, 1.0]) {
    const y = box.top - 900 * (0.9 - frac * 0.45);
    await page.evaluate((t) => window.scrollTo(0, Math.max(0, t)), y);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `/tmp/noolam-shots/fan2-${frac}.png`, clip: { x: 0, y: 0, width: 1440, height: 900 } });
  }
}
await browser.close();
