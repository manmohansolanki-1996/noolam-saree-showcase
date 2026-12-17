import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/women";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

const info = await page.evaluate(() => {
  // @ts-ignore
  const triggers = window.gsap?.core ? [] : [];
  // ScrollTrigger is registered on the gsap plugin registry; access via global if exposed.
  // Fallback: walk all ScrollTrigger instances via the ScrollTrigger class if window exposes it.
  // Next.js bundles don't expose it globally by default, so instead read computed styles directly.
  const cards = Array.from(document.querySelectorAll(".fan-card-wrapper"));
  return cards.map((el, i) => {
    const style = getComputedStyle(el);
    return { i, transform: style.transform, opacity: style.opacity };
  });
});
console.log("AT LOAD (scrollY=0):", JSON.stringify(info, null, 2));

const rowTop = await page.evaluate(() => {
  const el = document.querySelector(".fan-card-wrapper");
  const rect = el.getBoundingClientRect();
  return rect.top + window.scrollY;
});
console.log("rowTop:", rowTop);

for (const y of [rowTop - 2000, rowTop - 1200, rowTop - 800, rowTop - 400, rowTop]) {
  await page.evaluate((v) => window.scrollTo(0, Math.max(0, v)), y);
  await page.waitForTimeout(1500);
  const state = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll(".fan-card-wrapper"));
    return { scrollY: window.scrollY, first: getComputedStyle(cards[0]).transform, firstOpacity: getComputedStyle(cards[0]).opacity };
  });
  console.log("target", y, "->", state);
}

await browser.close();
