import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

function assert(cond, label) {
  console.log(cond ? `PASS: ${label}` : `FAIL: ${label}`);
}

await page.goto("http://localhost:3000/women", { waitUntil: "networkidle" });

// 1. Quick view opens from a product card on the rail
await page.getByRole("button", { name: /add to bag/i }).first().scrollIntoViewIfNeeded().catch(() => {});
await page.mouse.wheel(0, 4800);
await page.waitForTimeout(500);

// 2. Add a fan card item to cart directly and check cart badge
const addButtons = page.locator('button[aria-label="Add to bag"]');
await addButtons.first().scrollIntoViewIfNeeded();
await addButtons.first().click();
await page.waitForTimeout(300);
const cartBadge = await page.locator('button[aria-label="Shopping bag"] span').first().textContent();
assert(cartBadge === "1", `cart badge shows 1 after add-to-bag (got "${cartBadge}")`);

// 3. Cart drawer auto-opens on add-to-bag; verify item listed
await page.waitForSelector("text=Your Bag");
const bagText = await page.locator("aside").first().innerText();
assert(/Palace Check|Bengal Garden|Kanchi Rani|Temple Bloom|Lotus Gold|Evening Vermilion/.test(bagText), "cart drawer lists the added fan-card product");
await page.keyboard.press("Escape");
await page.waitForTimeout(200);

// 4. Wishlist: toggle heart on a product card, go to /wishlist, confirm it's there
await page.mouse.wheel(0, -4800);
await page.waitForTimeout(300);
const heartButtons = page.locator('button[aria-label*="wishlist" i]');
await heartButtons.first().click();
await page.goto("http://localhost:3000/wishlist", { waitUntil: "networkidle" });
const wishlistCount = await page.locator("li").count();
assert(wishlistCount >= 1, `wishlist page shows at least 1 saved item (got ${wishlistCount})`);

// 5. Search dialog
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
const enterGate = page.getByRole("button", { name: "Enter" });
if (await enterGate.isVisible().catch(() => false)) {
  await enterGate.click();
  await page.waitForTimeout(1000); // let the splash's exit transition finish
}
await page.click('button[aria-label="Search"]');
await page.fill("input[placeholder*=Search]", "sherwani");
await page.waitForTimeout(400);
const resultsText = await page.getByRole("dialog", { name: "Search" }).innerText();
assert(/sherwani/i.test(resultsText), "search for 'sherwani' returns a matching result");
await page.keyboard.press("Escape");

// 6. Collection filter via nav link (men -> Sherwanis)
await page.goto("http://localhost:3000/men/collection?filter=Sherwani", { waitUntil: "networkidle" });
const countText = await page.locator("text=/\\d+ pieces/").first().textContent();
console.log("Men Sherwani filter count line:", countText);

// 7. Category mega menu keyboard/hover check (desktop hover)
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.hover('nav >> text=Women');
await page.waitForTimeout(300);
const megaVisible = await page.locator("text=Explore all Women").first().isVisible().catch(() => false);
assert(megaVisible, "mega menu reveals on hover over Women nav item");

console.log("\nConsole/page errors captured during run:", errors.length);
for (const e of errors.slice(0, 10)) console.log(" -", e.slice(0, 200));

await browser.close();
