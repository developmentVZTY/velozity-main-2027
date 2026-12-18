// Writes lighter copies of the large product images to public/sized/<width>/, which lib/images.ts points to.
// Run again after adding or replacing one of them: npm run images
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const PUBLIC = fileURLToPath(new URL("../public", import.meta.url));
const dashboards = readdirSync(join(PUBLIC, "products")).map((p) => `/products/${p}/${p}-dashboard-hero.webp`);
const devices = readdirSync(join(PUBLIC, "assets/hardware")).filter((f) => f.endsWith(".webp")).map((f) => `/assets/hardware/${f}`);
const jobs = [
  ...dashboards.flatMap((src) => [[src, 800], [src, 1400]]),
  ...devices.map((src) => [src, 800]),
  ["/media/milk-factory.webp", 1400],
  ["/assets/clients/nandini.webp", 240],
];

let before = 0, after = 0;
for (const [src, width] of jobs) {
  const from = join(PUBLIC, src), to = join(PUBLIC, "sized", String(width), src);
  try { statSync(from); } catch { continue; }
  mkdirSync(dirname(to), { recursive: true });
  await sharp(from).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(to);
  before += statSync(from).size; after += statSync(to).size;
}
console.log(`${jobs.length} images: ${Math.round(before / 1024)} KB → ${Math.round(after / 1024)} KB`);
