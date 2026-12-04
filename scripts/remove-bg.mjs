// Local, free background removal for every product image.
// Creates /public/products/<name>-cut.png for each product photo that doesn't
// already have one. Runs entirely on your machine (no API, no cost, no limits).
//
//   npm run bg          # only products missing a -cut file (fast, resumable)
//   npm run bg -- --all # re-do every product, overwriting existing -cut files
//
import { readdir, readFile, writeFile, access } from "node:fs/promises";
import { join, extname, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { removeBackground } from "@imgly/background-removal-node";

const DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "products");
const FORCE = process.argv.includes("--all");
const SRC_EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);

const exists = (p) => access(p).then(() => true).catch(() => false);

const files = (await readdir(DIR))
  .filter((f) => SRC_EXT.has(extname(f).toLowerCase()))
  .filter((f) => !basename(f, extname(f)).endsWith("-cut")); // skip cutouts themselves

let done = 0, skipped = 0, failed = 0;
console.log(`Found ${files.length} product images in ${DIR}\n`);

for (const file of files) {
  const name = basename(file, extname(file));
  const out = join(DIR, `${name}-cut.png`);

  if (!FORCE && (await exists(out))) {
    skipped++;
    continue;
  }

  try {
    process.stdout.write(`• ${file} … `);
    const bytes = await readFile(join(DIR, file));
    const ext = extname(file).toLowerCase().replace(".", "");
    const mime = ext === "jpg" ? "image/jpeg" : `image/${ext}`;
    const input = new Blob([bytes], { type: mime });
    const blob = await removeBackground(input);
    const buffer = Buffer.from(await blob.arrayBuffer());
    await writeFile(out, buffer);
    done++;
    console.log(`done → ${name}-cut.png`);
  } catch (err) {
    failed++;
    console.log(`FAILED: ${err?.message || err}`);
  }
}

console.log(`\nFinished. Created ${done}, skipped ${skipped} (already had -cut), failed ${failed}.`);
