// One-time local image generation script.
// Reads content/catalog.json, builds a prompt per item via promptBuilder.mjs, and calls the
// Gemini image-generation API, saving JPGs under public/generated/<category>/<section>/<slug>.jpg.
//
// Usage: node scripts/generate-images.mjs [--only=women,archive] [--force]
//
// Safe to re-run: existing files are skipped unless --force is passed.
// The API key is read from .env.local and is never written anywhere else.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildPrompt } from "./promptBuilder.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

function loadEnvLocal() {
  const path = join(ROOT, ".env.local");
  if (!existsSync(path)) return {};
  const out = {};
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) out[m[1]] = m[2].trim();
  }
  return out;
}

const env = { ...loadEnvLocal(), ...process.env };
const API_KEY = env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("GEMINI_API_KEY not found in .env.local or environment.");
  process.exit(1);
}

const MODEL = env.GEMINI_IMAGE_MODEL || "gemini-3.1-flash-image";
const CONCURRENCY = Number(env.GEMINI_CONCURRENCY || 4);
const MAX_RETRIES = 3;

const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyArg = args.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.replace("--only=", "").split(",") : null;

const catalog = JSON.parse(readFileSync(join(ROOT, "content/catalog.json"), "utf8"));

/** @type {{category:string, section:string, item:any, outPath:string}[]} */
const jobs = [];

for (const category of ["women", "men", "kids"]) {
  const data = catalog[category];
  if (only && !only.includes(category)) continue;

  if (!only || only.includes("hero")) {
    jobs.push({ category, section: "hero", item: data.hero, outPath: join(ROOT, `public/generated/${category}/hero.jpg`) });
  }
  for (const section of ["archive", "studio", "fanCards", "rail", "museLifestyle", "reels", "occasion"]) {
    if (only && only.length > 1 && !only.includes(section)) continue;
    for (const item of data[section]) {
      jobs.push({
        category,
        section,
        item,
        outPath: join(ROOT, `public/generated/${category}/${section}/${item.slug}.jpg`),
      });
    }
  }
}

if (!only || only.includes("homepage")) {
  for (const [slug, item] of Object.entries(catalog.homepage)) {
    jobs.push({ category: "homepage", section: "campaign", item, outPath: join(ROOT, `public/generated/homepage/${item.slug || slug}.jpg`) });
  }
}

const pending = force ? jobs : jobs.filter((j) => !existsSync(j.outPath));
console.log(`Total jobs: ${jobs.length}. Pending (not yet generated): ${pending.length}.`);

async function generateOne(job) {
  const { category, section, item, outPath } = job;
  const { prompt, aspectRatio } = buildPrompt(category, section, item);

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio } },
          }),
        }
      );
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status}: ${text.slice(0, 300)}`);
      }
      const data = await res.json();
      const part = data?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
      if (!part) throw new Error("No inlineData in response: " + JSON.stringify(data).slice(0, 300));

      mkdirSync(dirname(outPath), { recursive: true });
      writeFileSync(outPath, Buffer.from(part.data, "base64"));
      return { ok: true, job };
    } catch (err) {
      if (attempt === MAX_RETRIES) {
        return { ok: false, job, error: String(err) };
      }
      await new Promise((r) => setTimeout(r, attempt * 3000));
    }
  }
}

async function runPool(items, size, worker) {
  const results = [];
  let i = 0;
  async function next() {
    while (i < items.length) {
      const idx = i++;
      const result = await worker(items[idx]);
      results.push(result);
      const done = results.length;
      const tag = `${items[idx].category}/${items[idx].section}/${items[idx].item.slug || "hero"}`;
      console.log(`[${done}/${items.length}] ${result.ok ? "OK  " : "FAIL"} ${tag}${result.ok ? "" : " -- " + result.error}`);
    }
  }
  await Promise.all(Array.from({ length: size }, next));
  return results;
}

const started = Date.now();
const results = await runPool(pending, CONCURRENCY, generateOne);
const failed = results.filter((r) => !r.ok);

console.log(`\nDone in ${Math.round((Date.now() - started) / 1000)}s. ${results.length - failed.length} succeeded, ${failed.length} failed.`);
if (failed.length) {
  writeFileSync(join(ROOT, "scripts/generation-failures.json"), JSON.stringify(failed.map((f) => ({ ...f.job, error: f.error })), null, 2));
  console.log("Failure details written to scripts/generation-failures.json — re-run the script to retry only missing files.");
}
