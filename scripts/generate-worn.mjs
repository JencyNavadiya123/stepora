// Auto-generate "worn on a foot" try-on images for products that don't have one.
//
// The Virtual Try-On page shows /public/worn/<same-filename>.png when it exists,
// otherwise it falls back to the plain studio image. This script fills the gaps:
// for every product in products.json whose worn image is missing, it sends the
// product's studio photo to an AI image-edit API and saves the returned
// "worn on a foot" render into /public/worn/ with the matching filename.
//
// ── Usage ────────────────────────────────────────────────────────────────
//   1. Put your API key in an env var (see PROVIDER below). Easiest:
//        setx OPENAI_API_KEY "sk-..."   (Windows, then reopen the terminal)
//      or run inline:  OPENAI_API_KEY=sk-... npm run gen:worn
//   2. Run:  npm run gen:worn
//      - add --force to regenerate images that already exist
//      - add --only=puma-suede-crib,nike-1 to limit to specific product ids
//
// It only ever WRITES new files into /public/worn/. It never touches your
// products.json, your studio images, or any existing worn image (unless --force).

import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PRODUCTS_JSON = path.join(ROOT, "src", "data", "products.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const WORN_DIR = path.join(PUBLIC_DIR, "worn");

// ── Config ──────────────────────────────────────────────────────────────
// Default provider is Google Gemini (FREE tier). Get a free key at
// https://aistudio.google.com/apikey and put it in .env as GEMINI_API_KEY.
// Gemini 2.5 Flash Image takes the product photo + prompt and renders the shoe
// worn on a foot — no payment, just rate limits. Set PROVIDER=openai to use a
// paid OpenAI key instead (OPENAI_API_KEY).
const PROVIDER = process.env.WORN_PROVIDER || "gemini";
const GEMINI_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";
const OPENAI_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1";
const CONCURRENCY = Number(process.env.WORN_CONCURRENCY || 1); // keep low for free rate limits

const prompt = (p) =>
  `Studio e-commerce virtual try-on photo. Take THIS exact shoe — ${p.brandName} ${p.name}, ` +
  `${p.colors?.[0]?.name || ""} ${p.material || ""} — and show it realistically WORN on a ` +
  `${p.gender === "kids" ? "child's" : p.gender === "women" ? "woman's" : "man's"} foot and lower leg, ` +
  `photographed on a clean light-grey seamless background, soft studio lighting, side angle, ` +
  `natural proportions, photorealistic, no text, no watermark. Keep the shoe's colour, shape, ` +
  `logo and material identical to the source image.`;

// ── Args ────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyArg = args.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.slice("--only=".length).split(",").map((s) => s.trim()) : null;

const mime = (f) =>
  f.endsWith(".jpg") || f.endsWith(".jpeg") ? "image/jpeg" : f.endsWith(".webp") ? "image/webp" : "image/png";

// Calls the image-edit API with the source studio image + prompt, returns PNG bytes.
async function callImageApi(product, srcBytes, srcName) {
  if (PROVIDER === "gemini") {
    if (!GEMINI_KEY)
      throw new Error("Set GEMINI_API_KEY in .env (free key: https://aistudio.google.com/apikey).");
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_KEY}`;
    const body = {
      contents: [
        {
          parts: [
            { text: prompt(product) },
            { inline_data: { mime_type: mime(srcName), data: srcBytes.toString("base64") } },
          ],
        },
      ],
    };
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const json = await res.json();
    const parts = json.candidates?.[0]?.content?.parts || [];
    const img = parts.find((p) => p.inline_data?.data || p.inlineData?.data);
    const b64 = img?.inline_data?.data || img?.inlineData?.data;
    if (!b64) throw new Error("Gemini returned no image (rate-limited or prompt blocked).");
    return Buffer.from(b64, "base64");
  }

  if (PROVIDER === "openai") {
    if (!OPENAI_KEY) throw new Error("Set OPENAI_API_KEY in your environment first.");
    const form = new FormData();
    form.append("model", OPENAI_MODEL);
    form.append("prompt", prompt(product));
    form.append("size", "1024x1024");
    form.append("image", new Blob([srcBytes], { type: mime(srcName) }), srcName);

    const res = await fetch("https://api.openai.com/v1/images/edits", {
      method: "POST",
      headers: { Authorization: `Bearer ${OPENAI_KEY}` },
      body: form,
    });
    if (!res.ok) throw new Error(`OpenAI ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const json = await res.json();
    const b64 = json.data?.[0]?.b64_json;
    if (!b64) throw new Error("No image returned by the API.");
    return Buffer.from(b64, "base64");
  }
  throw new Error(`Unknown PROVIDER "${PROVIDER}".`);
}

async function main() {
  await mkdir(WORN_DIR, { recursive: true });
  const products = JSON.parse(await readFile(PRODUCTS_JSON, "utf8"));
  const existing = new Set(await readdir(WORN_DIR).catch(() => []));

  // Figure out which products still need a worn image.
  let queue = products.filter((p) => {
    if (only && !only.includes(p.id)) return false;
    const file = p.image.split("/").pop();
    return force || !existing.has(file);
  });

  if (!queue.length) {
    console.log("✓ Every product already has a worn image. Nothing to generate.");
    console.log("  (Use --force to regenerate, or --only=<id> to target one.)");
    return;
  }

  console.log(`Generating worn images for ${queue.length} product(s) via ${PROVIDER}…\n`);
  let done = 0, failed = 0;

  // Simple concurrency pool.
  async function worker() {
    while (queue.length) {
      const p = queue.shift();
      const file = p.image.split("/").pop();
      const srcPath = path.join(PUBLIC_DIR, p.image.replace(/^\//, ""));
      try {
        if (!existsSync(srcPath)) throw new Error(`studio image not found: ${p.image}`);
        const srcBytes = await readFile(srcPath);
        const out = await callImageApi(p, srcBytes, file);
        await writeFile(path.join(WORN_DIR, file), out);
        console.log(`  ✓ ${p.id.padEnd(22)} → public/worn/${file}`);
        done++;
      } catch (err) {
        console.warn(`  ✗ ${p.id.padEnd(22)} ${err.message}`);
        failed++;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, worker));
  console.log(`\nDone. ${done} generated, ${failed} failed.`);
}

main().catch((e) => {
  console.error("Fatal:", e.message);
  process.exit(1);
});
