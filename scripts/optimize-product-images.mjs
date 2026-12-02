// Converts the product pictures in src/assets/products from PNG to compact WebP (transparency is kept).
// Called by scripts/import-pricelist.py; can also be run on its own:  node scripts/optimize-product-images.mjs
import { readdirSync, unlinkSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = new URL('../src/assets/products/', import.meta.url).pathname;
let before = 0;
let after = 0;
for (const file of readdirSync(dir).filter((name) => name.endsWith('.png'))) {
  const source = join(dir, file);
  const target = source.replace(/\.png$/, '.webp');
  before += statSync(source).size;
  await sharp(source).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toFile(target);
  after += statSync(target).size;
  unlinkSync(source);
}
console.log(`pictures: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
