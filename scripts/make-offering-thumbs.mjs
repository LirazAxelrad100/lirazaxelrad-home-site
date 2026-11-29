/**
 * Square thumbnails for the homepage's "בואו נעבוד ביחד" rows.
 *
 * They show at 64px, so these are 192px for retina screens, centre-cropped.
 *
 * Usage:
 *   node scripts/make-offering-thumbs.mjs <source.jpg> <name> [<source.jpg> <name> ...]
 *
 * e.g.  node scripts/make-offering-thumbs.mjs ~/Pictures/buddha.jpg meditation
 *
 * Writes public/assets/offerings/<name>.webp. Re-run after replacing a photo;
 * the output is deterministic, so running it again with the same input is safe.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SIZE = 192;
const OUT_DIR = "public/assets/offerings";

const args = process.argv.slice(2);
if (args.length === 0 || args.length % 2 !== 0) {
  console.error("usage: node scripts/make-offering-thumbs.mjs <source> <name> [...]");
  process.exit(1);
}

await mkdir(OUT_DIR, { recursive: true });

for (let i = 0; i < args.length; i += 2) {
  const [source, name] = [args[i], args[i + 1]];
  const out = `${OUT_DIR}/${name}.webp`;
  await sharp(source)
    .resize(SIZE, SIZE, { fit: "cover", position: "centre" })
    .webp({ quality: 82 })
    .toFile(out);
  console.log(`${out}  <-  ${source}`);
}
