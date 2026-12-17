import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await page.goto("http://localhost:3000/women", { waitUntil: "networkidle" });
await page.mouse.wheel(0, 1800);
await page.waitForTimeout(500);

// Add an accessory (not the first "In this look" row, which is the main garment) to cart + wishlist
const rows = page.locator('div:has(> h3:has-text("In this look")) >> ul > li');
const count = await rows.count();
console.log("look items found:", count);
if (count > 1) {
  const accessoryRow = rows.nth(1);
  await accessoryRow.locator('button[aria-label^="Add"]').click();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  await accessoryRow.locator('button[aria-label^="Wishlist"]').click();
}

await page.goto("http://localhost:3000/wishlist", { waitUntil: "networkidle" });
await page.waitForTimeout(300);
console.log("wishlist page errors so far:", errors.length);

await page.goto("http://localhost:3000/checkout", { waitUntil: "networkidle" });
await page.waitForTimeout(300);

console.log("Total errors:", errors.length);
for (const e of errors.slice(0, 10)) console.log(" -", e.slice(0, 300));

await browser.close();
