// Prepares a scene photo for the site: makes the 4:3 and 16:9 crops the pages use.
// Usage:  node scripts/add-scene.mjs path/to/photo.jpg scene-03-parking
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const [, , source, name] = process.argv;
if (!source || !name) {
  console.error('Usage: node scripts/add-scene.mjs <photo> <name, e.g. scene-03-parking>');
  process.exit(1);
}
const dir = new URL('../src/assets/scenes/', import.meta.url).pathname;
mkdirSync(dir, { recursive: true });
const crops = [
  ['4x3', 1600, 1200],
  ['16x9', 1920, 1080],
];
for (const [suffix, width, height] of crops) {
  await sharp(source)
    .rotate()
    .resize({ width, height, fit: 'cover', position: 'attention', withoutEnlargement: true })
    .jpeg({ quality: 86 })
    .toFile(`${dir}${name}-${suffix}.jpg`);
}
console.log(`ready: src/assets/scenes/${name}-4x3.jpg and ${name}-16x9.jpg`);
