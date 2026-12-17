import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

for (const cat of ["women", "kids"]) {
  await page.goto(`http://localhost:3000/${cat}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => {
    const v = document.querySelector("video");
    if (!v) return null;
    return { src: v.currentSrc, paused: v.paused, readyState: v.readyState, t1: v.currentTime };
  });
  await page.waitForTimeout(1000);
  const t2 = await page.evaluate(() => document.querySelector("video")?.currentTime);
  console.log(cat, "hero video:", JSON.stringify(info), "advancing:", t2 > (info?.t1 ?? -1));
}

// Muse film click-to-play test on women (has audio) and men (no audio)
for (const cat of ["women", "men"]) {
  await page.goto(`http://localhost:3000/${cat}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const playBtn = page.locator("button:has(svg)").filter({ has: page.locator("svg") }).first();
  // Find the muse film play button by scrolling to that section's button with aria via text content search instead
  const museButton = await page.$$eval("button", (btns) => {
    const b = btns.find((el) => el.closest("section") && el.querySelector("img") && el.getAttribute("disabled") === null && el.className.includes("aspect-video"));
    return b ? true : false;
  });
  console.log(cat, "muse film button found:", museButton);
}

console.log("Errors:", errors.length);
for (const e of errors.slice(0, 10)) console.log(" -", e.slice(0, 300));
await browser.close();
