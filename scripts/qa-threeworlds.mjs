import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

// Scroll to find the Three Worlds canvas section (homepage order: hero -> three worlds)
await page.evaluate(() => window.scrollTo(0, 1700));
await page.waitForTimeout(1500);
await page.screenshot({ path: "/tmp/noolam-shots/3dworlds-a.png" });

await page.evaluate(() => window.scrollTo(0, 2300));
await page.waitForTimeout(1500);
await page.screenshot({ path: "/tmp/noolam-shots/3dworlds-b.png" });

await page.evaluate(() => window.scrollTo(0, 3100));
await page.waitForTimeout(1500);
await page.screenshot({ path: "/tmp/noolam-shots/3dworlds-c.png" });

const hasCanvas = await page.locator("canvas").count();
console.log("canvas elements found:", hasCanvas);

// Verify the real links underneath are present and navigable without JS animation
const links = await page.locator('a[href="/women"], a[href="/men"], a[href="/kids"]').count();
console.log("category links found:", links);

console.log("Errors:", errors.length);
for (const e of errors.slice(0, 10)) console.log(" -", e.slice(0, 300));

await browser.close();
