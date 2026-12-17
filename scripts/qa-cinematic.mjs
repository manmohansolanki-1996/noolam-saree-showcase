import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/women";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(600);

async function snapshot(label) {
  const data = await page.evaluate(() => {
    const content = document.querySelector('[style*="will-change: transform"]');
    const y = window.scrollY;
    return { y, bodyHeight: document.body.scrollHeight };
  });
  console.log(label, JSON.stringify(data));
}

await snapshot("initial");

// Scroll down gradually and let Lenis ease catch up each time.
for (const target of [400, 900, 1400, 2000, 2800]) {
  await page.evaluate((t) => window.scrollTo(0, t), target);
  await page.waitForTimeout(1200);
  const actualY = await page.evaluate(() => window.scrollY);
  console.log(`target=${target} actualY=${actualY}`);
}

await page.screenshot({ path: "/tmp/noolam-shots/cinematic-scrolled.png" });

console.log("Errors:", errors.length);
for (const e of errors.slice(0, 10)) console.log(" -", e.slice(0, 300));

await browser.close();
