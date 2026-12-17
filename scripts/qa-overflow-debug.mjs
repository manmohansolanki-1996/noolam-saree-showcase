import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(800);

const result = await page.evaluate(() => {
  const docWidth = document.documentElement.clientWidth;
  const offenders = [];
  document.querySelectorAll("body *").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.right > docWidth + 1 || rect.left < -1) {
      offenders.push({
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 80),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        width: Math.round(rect.width),
      });
    }
  });
  return { docWidth, scrollWidth: document.documentElement.scrollWidth, offenders: offenders.slice(0, 15) };
});

console.log(JSON.stringify(result, null, 2));
await browser.close();
