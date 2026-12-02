// Converts product pictures in src/assets/products (PNG or JPEG) to compact WebP, 800 px on the long side.
// Called by scripts/import-pricelist.py. Run it by hand after putting a new photo into that folder:
//   node scripts/optimize-product-images.mjs
//
// Corrections from "pictures" in src/data/catalog-edits.json are applied while converting, so a new
// import of the price list keeps them. They are written per product code:
//   "350-04-0001": { "cropTop": 24 }   cut 24 px off the top of the finished picture (also cropBottom, cropLeft, cropRight)
//   "050-02-21200": { "rotate": 90 }   turn a quarter clockwise (-90: counter-clockwise)
// A picture that is already WebP is left alone. To apply a new correction to it, name it once:
//   node scripts/optimize-product-images.mjs image25
//
// The script also writes src/data/pictures.json: the pictures that are photographs with their own
// background, not cut-outs on white. The site shows those without blending them into the light tile.
import { readdirSync, readFileSync, writeFileSync, unlinkSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const path = (relative) => new URL(relative, import.meta.url).pathname;
const dir = path('../src/assets/products/');
const catalog = JSON.parse(readFileSync(path('../src/data/catalog.json'), 'utf8'));
const edits = JSON.parse(readFileSync(path('../src/data/catalog-edits.json'), 'utf8'));

// Corrections are kept per product code, because picture ids change from one price list to the next.
const corrections = {};
for (const item of [...catalog.products, ...(edits.extra ?? [])]) {
  const image = edits.overrides?.[item.code]?.image ?? item.image;
  const correction = edits.pictures?.[item.code];
  if (image && correction) corrections[image] = correction;
}

const redo = process.argv.slice(2).map((name) => name.replace(/\.webp$/, '') + '.webp');
const sources = [...readdirSync(dir).filter((name) => /\.(png|jpe?g)$/i.test(name)), ...redo];
let before = 0;
let after = 0;
for (const file of sources) {
  const source = join(dir, file);
  const target = source.replace(/\.(png|jpe?g)$/i, '.webp');
  const { cropTop = 0, cropBottom = 0, cropLeft = 0, cropRight = 0, rotate = 0 } = corrections[file.replace(/\.\w+$/, '')] ?? {};
  before += statSync(source).size;
  // rotate() applies the orientation a phone camera stores in the file.
  let picture = sharp(readFileSync(source)).rotate().resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true });
  if (cropTop || cropBottom || cropLeft || cropRight) {
    const { info } = await picture.toBuffer({ resolveWithObject: true });
    picture = sharp(await picture.png().toBuffer()).extract({ left: cropLeft, top: cropTop, width: info.width - cropLeft - cropRight, height: info.height - cropTop - cropBottom });
  }
  if (rotate) picture = sharp(await picture.png().toBuffer()).rotate(rotate);
  await picture.webp({ quality: 84 }).toFile(target);
  after += statSync(target).size;
  if (source !== target) unlinkSync(source);
}
console.log(`pictures: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);

// A cut-out has a white or transparent edge. A dark edge means a photograph with its own background.
const photos = [];
for (const file of readdirSync(dir).filter((name) => name.endsWith('.webp'))) {
  const { data, info } = await sharp(join(dir, file)).flatten({ background: '#ffffff' }).greyscale().raw().toBuffer({ resolveWithObject: true });
  let sum = 0;
  let count = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (x > 2 && y > 2 && x < info.width - 3 && y < info.height - 3) continue;
      sum += data[y * info.width + x];
      count++;
    }
  }
  if (sum / count < 200) photos.push(file.replace('.webp', ''));
}
photos.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
writeFileSync(path('../src/data/pictures.json'), JSON.stringify({ photos }, null, 1) + '\n');
console.log(`photographs with their own background: ${photos.join(', ') || 'none'}`);
