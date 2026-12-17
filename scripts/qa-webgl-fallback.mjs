import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

// Disable WebGL before any page script runs.
await page.addInitScript(() => {
  const orig = HTMLCanvasElement.prototype.getContext;
  // @ts-expect-error -- deliberately widening getContext's overloaded signature for this stub
  HTMLCanvasElement.prototype.getContext = function (type, ...args) {
    if (typeof type === "string" && type.toLowerCase().includes("webgl")) return null;
    return orig.call(this, type, ...args);
  };
});

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
await page.evaluate(() => window.scrollTo(0, 2300));
await page.waitForTimeout(1200);

const canvasCount = await page.locator("canvas").count();
const linksVisible = await page.locator('a[href="/women"]:visible, a[href="/men"]:visible, a[href="/kids"]:visible').count();
console.log("canvas elements (should be 0 R3F canvases when WebGL is unavailable):", canvasCount);
console.log("category links still visible/usable:", linksVisible);

await page.screenshot({ path: "/tmp/noolam-shots/webgl-fallback.png" });

console.log("Errors:", errors.length);
for (const e of errors.slice(0, 10)) console.log(" -", e.slice(0, 300));
await browser.close();
