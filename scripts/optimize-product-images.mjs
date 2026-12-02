// Converts product pictures in src/assets/products (PNG or JPEG) to compact WebP, 800 px on the long side.
// Called by scripts/import-pricelist.py. Run it by hand after putting a new photo into that folder:
//   node scripts/optimize-product-images.mjs
import { readdirSync, unlinkSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = new URL('../src/assets/products/', import.meta.url).pathname;
let before = 0;
let after = 0;
for (const file of readdirSync(dir).filter((name) => /\.(png|jpe?g)$/i.test(name))) {
  const source = join(dir, file);
  const target = source.replace(/\.(png|jpe?g)$/i, '.webp');
  before += statSync(source).size;
  // rotate() applies the orientation a phone camera stores in the file.
  await sharp(source).rotate().resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toFile(target);
  after += statSync(target).size;
  unlinkSync(source);
}
console.log(`pictures: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
